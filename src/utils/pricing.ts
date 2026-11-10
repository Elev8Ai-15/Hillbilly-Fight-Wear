// ============================================
// Pricing Engine - Single source of truth for all price calculations
// Used by: API routes, Stripe integration, email receipts
// ============================================
import { garments, graphics, placements, shopProducts, type ShopProduct } from '../data/catalog'

// ============================================
// PRICING CONSTANTS
// ============================================
export const PRICING = {
  // Graphic placement pricing (custom builder)
  // NEW MODEL: First logo is INCLUDED in base price. Only additional back graphics cost extra.
  GRAPHIC_SMALL_PLACEMENT: 10.00,   // Left chest, right chest, hat front
  GRAPHIC_FULL_PLACEMENT: 15.00,    // Full front, full back
  ADDITIONAL_BACK_GRAPHIC: 15.00,   // Second user-selected graphic on back

  // Shipping: FREE on all orders (included in product price)
  SHIPPING_FLAT: 0.00,

  // Tax rate: 0% — the client should set their own tax rate in Stripe
  // Stripe handles tax calculation via Stripe Tax or manual setup
  TAX_RATE: 0.00,

  // Promotions
  PROMO_TSHIRT_TANK_BUNDLE: true,            // 2 T-Shirts/Tanks for a flat bundle price (scales in pairs)
  PROMO_TSHIRT_TANK_BUNDLE_PRICE: 50,         // Flat price per pair of T-Shirts/Tanks
  PROMO_STICKER_BUNDLE_5_FOR_29: true,      // 5 Stickers for $29
  PROMO_HAT_HOODIE_FREE_STICKER: true,      // Free sticker with hat/hoodie purchase

  // Cart limits
  MAX_ITEMS_PER_PRODUCT: 100,
  MAX_CART_ITEMS: 50,
  MAX_ORDER_TOTAL: 50000.00,
  MIN_ORDER_TOTAL: 0.01,
} as const

// ============================================
// TYPES
// ============================================

export type CartItem = {
  productId: string
  title: string
  price: number          // unit price in dollars
  image: string
  size: string
  color: string
  style: string
  qty: number
  type?: 'garment' | 'decal'
  garmentType?: string
}

export type BuilderOrder = {
  garment: string
  size: string
  color: string
  graphic: string                    // User's chosen front logo (included in base price)
  placement: string                  // Fixed: 'full-front' for all shirts/tanks
  additionalGraphics: { graphic: string; placement: string }[]  // Optional second back graphic (+$15)
  // Note: Mandatory 3" HFW logo on back neck is automatic, not in additionalGraphics
}

export type PricingBreakdown = {
  subtotal: number         // Sum of all items before discounts
  discount: number         // Total discount amount
  discountDetails: DiscountDetail[]  // Itemized discounts
  shipping: number         // Shipping cost
  tax: number              // Tax amount
  total: number            // Final total
  lineItems: LineItem[]    // Itemized line items with unit prices
  freeItems: FreeItem[]    // Free items added by promotions
}

export type LineItem = {
  productId: string
  title: string
  unitPrice: number
  qty: number
  subtotal: number
  size?: string
  color?: string
  style?: string
  type?: string
}

export type DiscountDetail = {
  type: string
  description: string
  amount: number
}

export type FreeItem = {
  title: string
  reason: string
}

export type BuilderPricing = {
  garmentName: string
  garmentPrice: number
  size: string
  color: string
  primaryGraphic: { name: string; placement: string; price: number }  // price=0 (included in base)
  backHfwLogo: { name: string; placement: string; price: number }    // Mandatory 3" HFW logo (included)
  additionalGraphics: { name: string; placement: string; price: number }[]  // Optional +$15 each
  subtotal: number
  total: number
}

// ============================================
// HELPER FUNCTIONS
// ============================================

/** Round to 2 decimal places (currency-safe) */
export function roundCurrency(amount: number): number {
  return Math.round(amount * 100) / 100
}

/** Get the graphic price based on placement type */
export function getGraphicPrice(placementId: string): number {
  const p = placements.find(x => x.id === placementId)
  return (p && p.isSmall) ? PRICING.GRAPHIC_SMALL_PLACEMENT : PRICING.GRAPHIC_FULL_PLACEMENT
}

/** Look up a shop product by ID with server-side pricing */
export function getProductById(productId: string): ShopProduct | undefined {
  return shopProducts.find(p => p.id === productId)
}

/** Determine if a product is a T-shirt or Tank (for buy 2 get 1 promo) */
function isTshirtOrTank(item: CartItem): boolean {
  // Check cart item garmentType first, then fall back to catalog lookup
  const gt = item.garmentType || (getProductById(item.productId)?.garmentType) || ''
  return gt === 'tshirt' || gt === 'tank-womens' || gt === 'tank-mens'
}

/** Determine if a product is a decal/sticker */
function isDecal(item: CartItem): boolean {
  return item.type === 'decal' || item.productId.startsWith('d')
}

/** Determine if a product is a hat or hoodie (for free sticker promo) */
function isHatOrHoodie(item: CartItem): boolean {
  const gt = item.garmentType || (getProductById(item.productId)?.garmentType) || ''
  return gt === 'hoodie' || gt === 'trucker-hat' || gt === 'beanie' ||
    item.productId.startsWith('h') ||
    item.title.toLowerCase().includes('hoodie')
}

// ============================================
// CART PRICING CALCULATOR
// ============================================

/**
 * Calculate complete pricing breakdown for a shopping cart.
 * Enforces server-side catalog prices and applies promotions.
 */
export function calculateCartPricing(cartItems: CartItem[]): PricingBreakdown {
  const lineItems: LineItem[] = []
  const discountDetails: DiscountDetail[] = []
  const freeItems: FreeItem[] = []
  let subtotal = 0
  let discount = 0

  // Step 1: Validate and build line items with server-side prices
  for (const item of cartItems) {
    // Enforce catalog price (ignore client-submitted price)
    const catalogProduct = getProductById(item.productId)
    const serverPrice = catalogProduct ? catalogProduct.priceNum : item.price

    const itemSubtotal = roundCurrency(serverPrice * item.qty)
    subtotal += itemSubtotal

    lineItems.push({
      productId: item.productId,
      title: item.title,
      unitPrice: serverPrice,
      qty: item.qty,
      subtotal: itemSubtotal,
      size: item.size || undefined,
      color: item.color || undefined,
      style: item.style || undefined,
      type: item.type || (item.productId.startsWith('d') ? 'decal' : 'garment'),
    })
  }

  // Step 2: Apply promotions

  // PROMO 1: 2 T-Shirts/Tanks for $50 (flat price per pair)
  // Discount = (regular price of items in pairs) − (pairs × bundle price)
  // Pairs are formed from the most-expensive items first to maximize customer savings.
  if (PRICING.PROMO_TSHIRT_TANK_BUNDLE) {
    const tshirtTankItems = cartItems.filter(i => isTshirtOrTank(i))
    const totalTshirtTankQty = tshirtTankItems.reduce((sum, i) => sum + i.qty, 0)
    const pairCount = Math.floor(totalTshirtTankQty / 2) // every 2 form a bundle pair

    if (pairCount > 0) {
      // Expand each item into individual unit prices
      const expandedPrices: number[] = []
      for (const item of tshirtTankItems) {
        const catalogProduct = getProductById(item.productId)
        const price = catalogProduct ? catalogProduct.priceNum : item.price
        for (let i = 0; i < item.qty; i++) {
          expandedPrices.push(price)
        }
      }
      // Sort most expensive first so the highest-value pairs get the bundle price
      expandedPrices.sort((a, b) => b - a)

      const pairedQty = pairCount * 2
      let regularPriceForPaired = 0
      for (let i = 0; i < pairedQty && i < expandedPrices.length; i++) {
        regularPriceForPaired += expandedPrices[i]
      }
      const bundleTotal = pairCount * PRICING.PROMO_TSHIRT_TANK_BUNDLE_PRICE
      const pairDiscount = regularPriceForPaired - bundleTotal

      if (pairDiscount > 0) {
        discount += pairDiscount
        discountDetails.push({
          type: 'TSHIRT_TANK_2_FOR_50',
          description: `2 for $${PRICING.PROMO_TSHIRT_TANK_BUNDLE_PRICE} (T-Shirts & Tanks) - ${pairCount} pair${pairCount > 1 ? 's' : ''}`,
          amount: roundCurrency(pairDiscount),
        })
      }
    }
  }

  // PROMO 2: 5 Stickers for $29
  if (PRICING.PROMO_STICKER_BUNDLE_5_FOR_29) {
    const decalItems = cartItems.filter(i => isDecal(i))
    const totalDecalQty = decalItems.reduce((sum, i) => sum + i.qty, 0)
    const bundleCount = Math.floor(totalDecalQty / 5)

    if (bundleCount > 0) {
      // Calculate what the decals would cost at regular price
      const expandedDecalPrices: number[] = []
      for (const item of decalItems) {
        const catalogProduct = getProductById(item.productId)
        const price = catalogProduct ? catalogProduct.priceNum : item.price
        for (let i = 0; i < item.qty; i++) {
          expandedDecalPrices.push(price)
        }
      }
      expandedDecalPrices.sort((a, b) => b - a) // most expensive first

      // For each bundle of 5, replace regular price with $29
      const bundledQty = bundleCount * 5
      let regularPriceForBundled = 0
      for (let i = 0; i < bundledQty && i < expandedDecalPrices.length; i++) {
        regularPriceForBundled += expandedDecalPrices[i]
      }
      const bundlePrice = bundleCount * 29
      const bundleDiscount = regularPriceForBundled - bundlePrice

      if (bundleDiscount > 0) {
        discount += bundleDiscount
        discountDetails.push({
          type: 'STICKER_BUNDLE_5_FOR_29',
          description: `Sticker Bundle (5 for $29) - ${bundleCount} bundle${bundleCount > 1 ? 's' : ''}`,
          amount: roundCurrency(bundleDiscount),
        })
      }
    }
  }

  // PROMO 3: Free sticker with hat or hoodie purchase
  if (PRICING.PROMO_HAT_HOODIE_FREE_STICKER) {
    const hatHoodieItems = cartItems.filter(i => isHatOrHoodie(i))
    const totalHatHoodieQty = hatHoodieItems.reduce((sum, i) => sum + i.qty, 0)

    if (totalHatHoodieQty > 0) {
      freeItems.push({
        title: `Free Sticker${totalHatHoodieQty > 1 ? 's' : ''} (${totalHatHoodieQty})`,
        reason: `Complimentary sticker with each hat & hoodie purchase`,
      })
    }
  }

  // Step 3: Calculate totals
  subtotal = roundCurrency(subtotal)
  discount = roundCurrency(discount)
  const afterDiscount = roundCurrency(subtotal - discount)
  const shipping = PRICING.SHIPPING_FLAT
  const tax = roundCurrency(afterDiscount * PRICING.TAX_RATE)
  const total = roundCurrency(afterDiscount + shipping + tax)

  return {
    subtotal,
    discount,
    discountDetails,
    shipping,
    tax,
    total,
    lineItems,
    freeItems,
  }
}

// ============================================
// BUILDER PRICING CALCULATOR
// ============================================

/**
 * Calculate pricing for the custom garment builder.
 * NEW MODEL:
 * - Base price includes garment + first front logo + mandatory 3" HFW back neck logo
 * - T-Shirts & Tanks: $30 | Thermals: $40 | Hoodies: $50
 * - Additional second graphic on back: +$15
 * - No size/location selection for logos — positions are fixed
 */
export function calculateBuilderPricing(order: BuilderOrder): BuilderPricing | { error: string } {
  const g = garments.find(x => x.id === order.garment)
  if (!g) return { error: 'Invalid garment' }

  const gr = graphics.find(x => x.id === order.graphic)
  if (!gr) return { error: 'Invalid graphic' }

  // Validate size
  if (!g.sizes.includes(order.size)) return { error: 'Invalid size for this garment' }

  // Validate color
  if (!(g.images as Record<string, any>)[order.color]) return { error: 'Invalid color for this garment' }

  // Validate graphic restrictions
  if (gr.restrictToGarments?.length > 0 && !gr.restrictToGarments.includes(order.garment)) {
    return { error: `Graphic "${gr.name}" is not available for this garment` }
  }

  // Primary graphic is INCLUDED in base price (price = 0)
  const primaryPrice = 0

  // Additional graphics cost $15 each (for back placement)
  const additionalGraphicDetails = order.additionalGraphics.map(ag => {
    const agGraphic = graphics.find(x => x.id === ag.graphic)
    const agPlacement = placements.find(x => x.id === ag.placement)
    return {
      name: agGraphic?.name || ag.graphic,
      placement: agPlacement?.name || ag.placement,
      price: PRICING.ADDITIONAL_BACK_GRAPHIC,
    }
  })

  const additionalCost = additionalGraphicDetails.reduce((sum, ag) => sum + ag.price, 0)
  const subtotal = g.basePrice + primaryPrice + additionalCost
  const total = roundCurrency(subtotal)

  return {
    garmentName: g.name,
    garmentPrice: g.basePrice,
    size: order.size,
    color: order.color,
    primaryGraphic: {
      name: gr.name,
      placement: placements.find(x => x.id === order.placement)?.name || order.placement,  // 'Full Front' | 'Full Back'
      price: primaryPrice,
    },
    backHfwLogo: {
      name: 'HFW Logo (3" Back Neck)',
      placement: 'Back Neck',
      price: 0,  // Included in base price
    },
    additionalGraphics: additionalGraphicDetails,
    subtotal: total,
    total,
  }
}

// ============================================
// CART VALIDATION
// ============================================

export type ValidationResult = { valid: true } | { valid: false; error: string }

/**
 * Validate cart items for checkout.
 * Checks: non-empty, valid quantities, valid products, price matches, limits.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- Cart items from JSON are inherently untyped
export function validateCart(cartItems: any[]): ValidationResult {
  if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
    return { valid: false, error: 'Cart is empty' }
  }

  if (cartItems.length > PRICING.MAX_CART_ITEMS) {
    return { valid: false, error: `Too many items in cart (max ${PRICING.MAX_CART_ITEMS})` }
  }

  for (const item of cartItems) {
    if (!item.title || typeof item.title !== 'string') {
      return { valid: false, error: 'Invalid cart item: missing title' }
    }
    if (typeof item.price !== 'number' || !Number.isFinite(item.price) || item.price < 0) {
      return { valid: false, error: `Invalid price for "${item.title}"` }
    }
    if (typeof item.qty !== 'number' || !Number.isInteger(item.qty) || item.qty < 1) {
      return { valid: false, error: `Invalid quantity for "${item.title}"` }
    }
    if (item.qty > PRICING.MAX_ITEMS_PER_PRODUCT) {
      return { valid: false, error: `Maximum quantity per item is ${PRICING.MAX_ITEMS_PER_PRODUCT}` }
    }

    // Every item must be a real catalog product. Before 2026-11-10 an unknown or missing productId fell through and
    // calculateCartPricing charged the CLIENT's price (a $0.01 checkout was possible on live Stripe).
    const catalogItem = item.productId ? getProductById(item.productId) : undefined
    if (!catalogItem) {
      return { valid: false, error: `"${item.title}" is not available` }
    }
    if (Math.abs(catalogItem.priceNum - item.price) > 0.01) {
      return {
        valid: false,
        error: `Price mismatch for "${item.title}". Expected $${catalogItem.priceNum.toFixed(2)}, got $${item.price.toFixed(2)}`,
      }
    }
  }

  return { valid: true }
}

// ============================================
// STRIPE PRODUCT/PRICE GENERATION
// ============================================

/**
 * Generate Stripe-compatible line items from a pricing breakdown.
 * Each line item includes product_data with name, description, and unit_amount in cents.
 */
export function generateStripeLineItems(pricing: PricingBreakdown): Array<{
  price_data: {
    currency: string
    product_data: { name: string; description?: string }
    unit_amount: number
  }
  quantity: number
}> {
  const stripeItems = pricing.lineItems.map(item => {
    const desc = [item.size, item.style, item.color].filter(Boolean).join(', ')
    return {
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.title,
          ...(desc ? { description: desc } : {}),
        },
        unit_amount: Math.round(item.unitPrice * 100), // cents
      },
      quantity: item.qty,
    }
  })

  // Add discount as a negative line item (or coupon)
  // Stripe doesn't support negative line items, so we'll use a discount coupon approach
  // For now, we'll adjust the last item or add it as metadata

  return stripeItems
}

/**
 * Generate Stripe checkout params for the entire cart including discounts.
 * Returns URLSearchParams ready for the Stripe API.
 */
export function generateStripeCheckoutParams(
  pricing: PricingBreakdown,
  successUrl: string,
  cancelUrl: string,
  customerEmail?: string
): URLSearchParams {
  const params = new URLSearchParams()
  params.append('mode', 'payment')
  params.append('success_url', successUrl)
  params.append('cancel_url', cancelUrl)
  params.append('shipping_address_collection[allowed_countries][]', 'US')
  params.append('phone_number_collection[enabled]', 'true')
  // CHECKOUT FIX: Force card-only payment to prevent Stripe dashboard config
  // from enabling Klarna (min-order limits) or Adaptive Pricing (currency conversion)
  // which can bounce customers back to cancel_url before payment completes.
  params.append('payment_method_types[]', 'card')
  params.append('billing_address_collection', 'auto')
  params.append('adaptive_pricing[enabled]', 'false')
  // Build the marketing list: create a Customer on every order (feeds Stripe's
  // abandoned-cart recovery). NOTE: do NOT add consent_collection[promotions]
  // until the promotions ToS is accepted at dashboard.stripe.com/settings/checkout
  // — live Stripe hard-rejects the session otherwise and checkout breaks.
  params.append('customer_creation', 'always')

  if (customerEmail) {
    params.append('customer_email', customerEmail)
  }

  // Add line items
  pricing.lineItems.forEach((item, i) => {
    const desc = [item.size, item.style, item.color].filter(Boolean).join(', ')
    params.append(`line_items[${i}][price_data][currency]`, 'usd')
    params.append(`line_items[${i}][price_data][product_data][name]`, item.title)
    if (desc) {
      params.append(`line_items[${i}][price_data][product_data][description]`, desc)
    }
    params.append(`line_items[${i}][price_data][unit_amount]`, String(Math.round(item.unitPrice * 100)))
    params.append(`line_items[${i}][quantity]`, String(item.qty))
  })

  // Note: Discount handling is done in stripe.ts createShopCheckoutSession()
  // by distributing discounts proportionally across line item prices.

  // Add order metadata
  params.append('metadata[order_source]', 'hillbilly-fightwear-shop')
  params.append('metadata[subtotal]', pricing.subtotal.toFixed(2))
  params.append('metadata[discount]', pricing.discount.toFixed(2))
  params.append('metadata[shipping]', pricing.shipping.toFixed(2))

  if (pricing.discountDetails.length > 0) {
    params.append('metadata[promotions]', pricing.discountDetails.map(d => d.type).join(','))
  }

  if (pricing.freeItems.length > 0) {
    params.append('metadata[free_items]', pricing.freeItems.map(f => f.title).join(', '))
  }

  return params
}

/**
 * Generate Stripe product catalog data for bulk creation.
 * Used when pushing products to Stripe.
 */
export function generateStripeProductCatalog(): Array<{
  name: string
  description: string
  metadata: Record<string, string>
  default_price_data: {
    currency: string
    unit_amount: number
  }
  images?: string[]
}> {
  return shopProducts.map(product => {
    const desc = [
      product.type === 'garment' ? 'Apparel' : 'Decal/Sticker',
      product.sizes ? `Sizes: ${product.sizes.join(', ')}` : '',
      product.colors ? `Colors: ${product.colors.join(', ')}` : '',
    ].filter(Boolean).join(' | ')

    return {
      name: product.title,
      description: desc || `${product.vendor} - ${product.title}`,
      metadata: {
        product_id: product.id,
        type: product.type,
        vendor: product.vendor,
        ...(product.garmentType ? { garment_type: product.garmentType } : {}),
      },
      default_price_data: {
        currency: 'usd',
        unit_amount: Math.round(product.priceNum * 100),
      },
      ...(product.image.startsWith('http') ? { images: [product.image] } : {}),
    }
  })
}
