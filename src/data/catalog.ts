// ============================================
// Product Catalog Data
// Single source of truth for all garments, graphics, placements,
// shop products, featured products, and carousel slides.
// Consumed by: homepage (index.tsx), API routes, build page.
// ============================================

// Type for shop products displayed in category grids and cart
export type ShopProduct = {
  id: string
  title: string
  vendor: string
  price: string
  priceNum: number
  image: string
  backImage?: string        // Back view product photo
  type: 'garment' | 'decal'
  garmentType?: string
  sizes?: string[]
  colors?: string[]
  styles?: string[]
  graphicId?: string        // Primary graphic overlay for front (maps to graphics[].id)
  backGraphicId?: string    // Back graphic overlay (maps to graphics[].id)
  colorImages?: Record<string, { front: string; back?: string }>  // per-colour photos (key = colors[] name)
  imageIsBack?: boolean     // `image` shows the BACK (print side) and backImage the front: labels swap, back shows first
}

export const garments = [
  {
    id: 'tshirt',
    name: 'T-Shirt (Unisex)',
    basePrice: 30.00,
    category: 'tops',
    sizes: ['YS', 'YM', 'YL', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
    supportsPlacement: true,
    images: {
      white: { front: '/images/garments/tshirt-white-front.png?v=2', back: '/images/garments/tshirt-white-back.png?v=2' },
      black: { front: '/images/garments/tshirt-black-front.png', back: '/images/garments/tshirt-black-back.png' },
      grey: { front: '/images/garments/tshirt-grey-front.png', back: '/images/garments/tshirt-grey-back.png' }
    }
  },
  {
    id: 'thermal',
    name: 'Thermal',
    basePrice: 40.00,
    category: 'tops',
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
    supportsPlacement: true,
    images: {
      white: { front: '/images/garments/thermal-white-front.png?v=3', back: '/images/garments/thermal-white-back.png?v=2' },
      black: { front: '/images/garments/thermal-black-front.png?v=2', back: '/images/garments/thermal-black-back.png' },
      grey: { front: '/images/garments/thermal-grey-front.png?v=2', back: '/images/garments/thermal-grey-back.png' }
    }
  },
  {
    id: 'hoodie',
    name: 'Pullover Hoodie',
    basePrice: 50.00,
    category: 'tops',
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
    supportsPlacement: true,
    images: {
      white: { front: '/images/garments/hoodie-white-front.png?v=2', back: '/images/garments/hoodie-white-back.png?v=2' },
      black: { front: '/images/garments/hoodie-black-front.png', back: '/images/garments/hoodie-black-back.png' },
      grey: { front: '/images/garments/hoodie-grey-front.png', back: '/images/garments/hoodie-grey-back.png' }
    }
  },
  {
    id: 'zipup-hoodie',
    name: 'Zip-Up Hoodie',
    basePrice: 50.00,
    category: 'tops',
    sizes: ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
    supportsPlacement: true,
    images: {
      white: { front: '/images/garments/zipup-hoodie-white-front.png?v=2', back: '/images/garments/zipup-hoodie-white-back.png?v=2' },
      black: { front: '/images/garments/zipup-hoodie-black-front.png', back: '/images/garments/zipup-hoodie-black-back.png' },
      grey: { front: '/images/garments/zipup-hoodie-grey-front.png', back: '/images/garments/zipup-hoodie-grey-back.png' }
    }
  },
  {
    id: 'tank-mens',
    name: "Tank Top (Men's)",
    basePrice: 30.00,
    category: 'tops',
    sizes: ['S', 'M', 'L', 'XL'],
    supportsPlacement: true,
    images: {
      white: { front: '/images/garments/tank-mens-white-front.png?v=2', back: '/images/garments/tank-mens-white-back.png?v=2' },
      black: { front: '/images/garments/tank-mens-black-front.png', back: '/images/garments/tank-mens-black-back.png' },
      grey: { front: '/images/garments/tank-mens-grey-front.png', back: '/images/garments/tank-mens-grey-back.png' }
    }
  },
  {
    id: 'tank-womens',
    name: "Tank Top (Women's)",
    basePrice: 30.00,
    category: 'tops',
    sizes: ['S', 'M', 'L', 'XL'],
    supportsPlacement: true,
    images: {
      white: { front: '/images/garments/tank-womens-white-front.png?v=2', back: '/images/garments/tank-womens-white-back.png?v=2' },
      black: { front: '/images/garments/tank-womens-black-front.png', back: '/images/garments/tank-womens-black-back.png' },
      grey: { front: '/images/garments/tank-womens-grey-front.png', back: '/images/garments/tank-womens-grey-back.png' }
    }
  },
  // Trucker Hat and Beanie removed from Build Your Own section per request
  // Hats are still available in the Shop Now section
]

// Graphics with optional restrictions for specific garments
// restrictToGarments: array of garment IDs this graphic is available for (empty = all)
export type Graphic = {
  id: string
  name: string
  thumbnail: string
  fullImage: string        // print art on black/grey garments
  fullImageDark?: string   // print art on white garments (white ink flipped dark)
  restrictToGarments: string[]
}

export const graphics: Graphic[] = [
  // HILLBILLY FIGHT WEAR LOGO (plain lettering only; the 3D "Black Shadow" / "White
  // Outline" versions were not approved, Brad 10/16)
  {
    id: 'hfw-logo',
    name: 'HFW Logo',
    thumbnail: '/images/graphics/print/hfw-logo-dark.png?v=2',
    fullImage: '/images/graphics/print/hfw-logo-light.png?v=3',  // black-ink art flipped to white for dark garments
    fullImageDark: '/images/graphics/print/hfw-logo-dark.png?v=2',  // white garments (original black ink)
    restrictToGarments: []
  },
  {
    id: 'human-cockfighter',
    name: 'Human Cockfighter',
    thumbnail: '/images/stickers/sticker-hcf.png?v=13',
    fullImage: '/images/graphics/print/human-cockfighter-light.png?v=1',  // from the real sticker art (scripts/print_art_from_stickers.py)
    fullImageDark: '/images/graphics/print/human-cockfighter-dark.png?v=1',  // white garments
    restrictToGarments: []
  },
  {
    id: 'thump-a-stranger',
    name: 'Thump A Stranger',
    thumbnail: '/images/stickers/sticker-thump.png?v=13',
    fullImage: '/images/graphics/print/thump-a-stranger-light.png?v=1',  // from the real sticker art (scripts/print_art_from_stickers.py)
    fullImageDark: '/images/graphics/print/thump-a-stranger-dark.png?v=1',  // white garments
    restrictToGarments: []
  },
  // 'gpg-design' (duplicate of GNF) and 'yycf-logo' (duplicate of Yes, You Can) removed
  // 10/16 (Brad). Old ?graphic= links for them are aliased in the /build page script.
  {
    id: 'hard-hittin',
    name: "Hard Hittin' HFW",
    thumbnail: '/images/graphics/print/hard-hittin-dark.png?v=1',
    fullImage: '/images/graphics/print/hard-hittin-light.png?v=1',  // black-ink art flipped to white for dark garments
    fullImageDark: '/images/graphics/print/hard-hittin-dark.png?v=1',  // white garments (original black ink)
    restrictToGarments: []
  },
  {
    id: 'fun-logo',
    name: 'FUN Logo',
    thumbnail: '/images/stickers/sticker-fun-ride.png?v=13',
    fullImage: '/images/graphics/print/fun-logo-light.png?v=1',  // from the real sticker art (scripts/print_art_from_stickers.py)
    fullImageDark: '/images/graphics/print/fun-logo-dark.png?v=1',  // white garments
    restrictToGarments: []
  },
  // NEW GRAPHICS - Added from Shop Now products
  {
    id: 'myob',
    name: 'MYOB (Mind Y\'own Business)',
    thumbnail: '/images/stickers/sticker-myob.png?v=15',
    fullImage: '/images/graphics/print/myob-light.png?v=1',  // from the real sticker art (scripts/print_art_from_stickers.py)
    fullImageDark: '/images/graphics/print/myob-dark.png?v=1',  // white garments
    restrictToGarments: []
  },
  {
    id: 'gnf',
    name: 'GNF',
    thumbnail: '/images/stickers/sticker-gnf.png?v=15',
    fullImage: '/images/graphics/print/gnf-light.png?v=1',  // from the real sticker art (scripts/print_art_from_stickers.py)
    fullImageDark: '/images/graphics/print/gnf-dark.png?v=1',  // white garments
    restrictToGarments: []
  },
  {
    id: 'wimb',
    name: 'WIMB (What\'s It Mean To You?)',
    thumbnail: '/images/graphics/wimb.png?v=11',
    fullImage: '/images/graphics/print/wimb-light.png?v=2',  // black-ink art flipped to white for dark garments
    fullImageDark: '/images/graphics/print/wimb-dark.png?v=1',  // white garments (original black ink)
    restrictToGarments: []
  },
  {
    id: 'cling-to-guns',
    name: 'Cling to Guns',
    thumbnail: '/images/stickers/sticker-your-neck.png?v=13',
    fullImage: '/images/graphics/print/cling-to-guns-light.png?v=1',  // from the real sticker art (scripts/print_art_from_stickers.py)
    fullImageDark: '/images/graphics/print/cling-to-guns-dark.png?v=1',  // white garments
    restrictToGarments: []
  },
  {
    id: 'yes-you-can',
    name: 'Yes, You Can',
    thumbnail: '/images/stickers/sticker-yes-you-can.png?v=13',
    fullImage: '/images/graphics/print/yes-you-can-light.png?v=1',  // from the real sticker art (scripts/print_art_from_stickers.py)
    fullImageDark: '/images/graphics/print/yes-you-can-dark.png?v=1',  // white garments
    restrictToGarments: []
  },
  {
    id: 'put-it-on-em',
    name: 'Put It On Em',
    thumbnail: '/images/stickers/sticker-put-it-on-em.png?v=15',
    fullImage: '/images/graphics/print/put-it-on-em-light.png?v=1',  // from the real sticker art (scripts/print_art_from_stickers.py)
    fullImageDark: '/images/graphics/print/put-it-on-em-dark.png?v=1',  // white garments
    restrictToGarments: []
  },
  {
    id: 'obama-tap',
    name: 'Obama Tap',
    thumbnail: '/images/stickers/sticker-obama-tap.png?v=13',
    fullImage: '/images/graphics/print/obama-tap-light.png?v=1',  // from the real sticker art (scripts/print_art_from_stickers.py)
    fullImageDark: '/images/graphics/print/obama-tap-dark.png?v=1',  // white garments
    restrictToGarments: []
  },
  {
    id: 'good-for-community',
    name: 'Good for Community',
    thumbnail: '/images/stickers/sticker-community.png?v=13',
    fullImage: '/images/graphics/print/good-for-community-light.png?v=1',  // from the real sticker art (scripts/print_art_from_stickers.py)
    fullImageDark: '/images/graphics/print/good-for-community-dark.png?v=1',  // white garments
    restrictToGarments: []
  },
  // Hard Hittin' graphic removed from Build Your Own per request
  {
    id: 'staunch-chm',
    name: 'Staunch Properties (CHM)',
    thumbnail: '/images/stickers/sticker-cunt.png?v=13',
    fullImage: '/images/graphics/print/staunch-chm-light.png?v=1',  // from the real sticker art (scripts/print_art_from_stickers.py)
    fullImageDark: '/images/graphics/print/staunch-chm-dark.png?v=1',  // white garments
    restrictToGarments: []
  },
  // SPECIAL: Thumpin' Is Lovin' - Women's Only (Tanks and T-Shirts)
  // Two color variants pointing to their correct color images (not the black sticker)
  {
    id: 'thumpin-is-lovin-pink',
    name: 'Thumpin\' Is Lovin\' (Pink)',
    thumbnail: '/images/graphics/thumpin-is-lovin-pink.png?v=12',
    fullImage: '/images/graphics/thumpin-is-lovin-pink.png?v=12',
    restrictToGarments: ['tank-womens', 'tshirt']  // Women's tanks and unisex t-shirts
  },
  {
    id: 'thumpin-is-lovin-purple',
    name: 'Thumpin\' Is Lovin\' (Purple)',
    thumbnail: '/images/graphics/thumpin-is-lovin-purple.png?v=13',
    fullImage: '/images/graphics/thumpin-is-lovin-purple.png?v=13',
    restrictToGarments: ['tank-womens', 'tshirt']  // Women's tanks and unisex t-shirts
  }
]

export const placements = [
  { id: 'full-front', name: 'Full Front', isSmall: false, forHats: false },
  { id: 'full-back', name: 'Full Back', isSmall: false, forHats: false },
  { id: 'left-chest', name: 'Left Chest', isSmall: true, forHats: false },
  { id: 'right-chest', name: 'Right Chest', isSmall: true, forHats: false },
  { id: 'hat-front', name: 'Hat Front', isSmall: true, forHats: true }
]

// Shop products organized by category
// type: 'garment' = clothing/hats (shows size→color flow), 'decal' = stickers/decals (shows expanded view)
// MENS CLOTHING - T-Shirts and Hoodies
export const mensClothing: ShopProduct[] = [
  { id: 'm1', title: 'MYOB Hoodie', vendor: 'Hillbilly Fight Wear', price: '$50.00', priceNum: 50, image: '/images/products/web/m1-myob-hoodie-front.webp', backImage: '/images/products/web/m1-myob-hoodie-back.webp', type: 'garment', garmentType: 'hoodie', sizes: ['S','M','L','XL','XXL'], colors: ['Black','White','Grey'], styles: ['Pullover','Zip-Up'], graphicId: 'myob' },
  { id: 'm2', imageIsBack: true, title: 'Thump a Stranger Hoodie', vendor: 'Hillbilly Fight Wear', price: '$50.00', priceNum: 50, image: '/images/products/web/m2-thump-hoodie-front.webp', backImage: '/images/products/web/m2-thump-hoodie-back.webp', type: 'garment', garmentType: 'hoodie', sizes: ['S','M','L','XL','XXL'], colors: ['Black','White','Grey'], styles: ['Pullover','Zip-Up'], graphicId: 'thump-a-stranger' },
  { id: 'm3', title: 'T-Shirt - HFW Classic', vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/m3-hfw-classic-front.webp', backImage: '/images/products/web/m3-hfw-classic-back.webp', type: 'garment', garmentType: 'tshirt', sizes: ['S','M','L','XL','XXL','XXXL'], colors: ['Black','White','Grey'], graphicId: 'hfw-logo' },
  { id: 'm4', title: 'T-Shirt - YYCF', vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/m4-yycf-front.webp', backImage: '/images/products/web/m4-yycf-back.webp', type: 'garment', garmentType: 'tshirt', sizes: ['S','M','L','XL','XXL','XXXL'], colors: ['Black','White','Grey'], graphicId: 'yes-you-can' },
  { id: 'm5', title: 'T-Shirt - Fun Ride', vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/m5-fun-ride-front.webp', backImage: '/images/products/web/m5-fun-ride-back.webp', type: 'garment', garmentType: 'tshirt', sizes: ['S','M','L','XL','XXL','XXXL'], colors: ['Black','White','Grey'], graphicId: 'fun-logo' },
  { id: 'm6', title: 'T-Shirt - GNF', vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/m6-gnf-front.webp', backImage: '/images/products/web/m6-gnf-back.webp', type: 'garment', garmentType: 'tshirt', sizes: ['S','M','L','XL','XXL','XXXL'], colors: ['Black','White','Grey'], graphicId: 'gnf' },
  { id: 'm7', title: 'T-Shirt - Human Cockfighter', vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/m7-hcf-front.webp', backImage: '/images/products/web/m7-hcf-back.webp', type: 'garment', garmentType: 'tshirt', sizes: ['S','M','L','XL','XXL','XXXL'], colors: ['Black','White','Grey'], graphicId: 'human-cockfighter' },
  { id: 'm8', title: 'T-Shirt - Thump a Stranger', vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/m8-thump-front.webp', backImage: '/images/products/web/m8-thump-back.webp', type: 'garment', garmentType: 'tshirt', sizes: ['S','M','L','XL','XXL','XXXL'], colors: ['Black','White','Grey'], graphicId: 'thump-a-stranger' },
  { id: 'm9', title: 'T-Shirt - WIMB', vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/m9-wimb-front.webp', backImage: '/images/products/web/m9-wimb-back.webp', type: 'garment', garmentType: 'tshirt', sizes: ['S','M','L','XL','XXL','XXXL'], colors: ['Black','White','Grey'], graphicId: 'wimb' },
  { id: 'm10', title: 'T-Shirt - Cling to Guns', vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/m10-cling-guns-front.webp?v=3', backImage: '/images/products/web/m10-cling-guns-back.webp?v=3', type: 'garment', garmentType: 'tshirt', sizes: ['S','M','L','XL','XXL','XXXL'], colors: ['Black','White','Grey'], graphicId: 'cling-to-guns' },
  { id: 'm11', title: 'T-Shirt - MYOB', vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/m11-myob-front.webp', backImage: '/images/products/web/m11-myob-back.webp', type: 'garment', garmentType: 'tshirt', sizes: ['S','M','L','XL','XXL','XXXL'], colors: ['Black','White','Grey'], graphicId: 'myob' },
  { id: 'm12', title: 'Staunch Properties - CHM Edition', vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/chm-front-web.webp', backImage: '/images/products/chm-back-web.webp', type: 'garment', garmentType: 'tshirt', sizes: ['S','M','L','XL','XXL','XXXL'], colors: ['Black','White','Grey'], graphicId: 'staunch-chm' },
  { id: 'm13', title: 'T-Shirt - Goodwood', vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/m13-goodwood-front.webp', backImage: '/images/products/web/m13-goodwood-back.webp', type: 'garment', garmentType: 'tshirt', sizes: ['S','M','L','XL','XXL','XXXL'], colors: ['Black','White','Grey'] },
  { id: 'm14', title: 'T-Shirt - Sit On My Deck (Staunch Properties)', vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/staunch-properties-tshirt.webp', backImage: '/images/products/staunch-properties-tshirt.webp', type: 'garment', garmentType: 'tshirt', sizes: ['S','M','L','XL','XXL','XXXL'], colors: ['Espresso','Black','Heather Tan'] }
]

// WOMENS CLOTHING - Tank Tops
// Pink is an INK colour on some designs (e.g. Thumpin' Is Lovin' Hot Pink), never a garment colour.
export const womensClothing: ShopProduct[] = [
  { id: 'w1', title: "Women's Tank - It's A Fun Ride", vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/w1-fun-ride-tank.webp', backImage: '/images/products/web/womens-tank-back-universal.webp', type: 'garment', garmentType: 'tank-womens', sizes: ['S','M','L','XL'], colors: ['Black','White','Grey'], graphicId: 'fun-logo' },
  { id: 'w2', title: "Women's Tank - HFW", vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/w2-hfw-tank.webp', backImage: '/images/products/web/womens-tank-back-universal.webp', type: 'garment', garmentType: 'tank-womens', sizes: ['S','M','L','XL'], colors: ['Black','White','Grey'], graphicId: 'hfw-logo' },
  { id: 'w3', title: "Women's Tank - Thump a Stranger", vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/w3-thump-tank.webp', backImage: '/images/products/web/womens-tank-back-universal.webp', type: 'garment', garmentType: 'tank-womens', sizes: ['S','M','L','XL'], colors: ['Black','White','Grey'], graphicId: 'thump-a-stranger' },
  { id: 'w4', title: "Women's Tank - Thumpin Is Lovin", vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/w4-thumpin-tank.webp', backImage: '/images/products/web/womens-tank-back-universal.webp', type: 'garment', garmentType: 'tank-womens', sizes: ['S','M','L','XL'], colors: ['Black','White','Grey'], graphicId: 'thumpin-is-lovin-pink' },
  { id: 'w5', title: "Women's Tank - Yes You Can", vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/w5-yesyoucan-tank.webp', backImage: '/images/products/web/womens-tank-back-universal.webp', type: 'garment', garmentType: 'tank-womens', sizes: ['S','M','L','XL'], colors: ['Black','White','Grey'], graphicId: 'yes-you-can' },
  { id: 'w6', title: "Women's Tank - GNF", vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/w6-gnf-tank.webp', backImage: '/images/products/web/womens-tank-back-universal.webp', type: 'garment', garmentType: 'tank-womens', sizes: ['S','M','L','XL'], colors: ['Black','White','Grey'], graphicId: 'gnf' },
  { id: 'w7', title: "Women's Tank - Thumpin Is Lovin (Hot Pink)", vendor: 'Hillbilly Fight Wear', price: '$30.00', priceNum: 30, image: '/images/products/web/colors/w7-black-front.webp?v=4', backImage: '/images/products/web/colors/w7-black-back.webp?v=4', type: 'garment', garmentType: 'tank-womens', sizes: ['S','M','L','XL'], colors: ['Black','White','Grey'], graphicId: 'thumpin-is-lovin-pink' }
]

// KIDS CLOTHING - Youth Hoodie
export const kidsClothing: ShopProduct[] = [
  { id: 'k1', title: 'Youth Hoodie', vendor: 'Hillbilly Fight Wear', price: '$50.00', priceNum: 50, image: '/images/products/web/k1-youth-hoodie-front.webp', backImage: '/images/products/web/k1-youth-hoodie-back.webp', type: 'garment', garmentType: 'hoodie', sizes: ['YS','YM','YL'], colors: ['Black','White','Grey'], styles: ['Pullover','Zip-Up'], graphicId: 'hfw-logo', backGraphicId: 'hfw-logo' }
]

// HATS - Trucker Hats and Beanies
export const hats: ShopProduct[] = [
  { id: 'h1', title: 'Beanie', vendor: 'Hillbilly Fight Wear', price: '$25.00', priceNum: 25, image: '/images/products/web/h1-beanie.webp?v=3', type: 'garment', garmentType: 'beanie', sizes: ['One Size'], colors: ['Black','Grey','White'] },
  { id: 'h2', title: 'Fitted Hat - GNF White', vendor: 'Hillbilly Fight Wear', price: '$45.00', priceNum: 45, image: '/images/products/web/h2-gnf-white-fitted.webp?v=3', type: 'garment', garmentType: 'trucker-hat', sizes: ['S/M','L/XL'], colors: ['White'] },
  { id: 'h3', title: 'Fitted Hat - GNF Black', vendor: 'Hillbilly Fight Wear', price: '$45.00', priceNum: 45, image: '/images/products/web/h3-gnf-black-fitted.webp?v=3', type: 'garment', garmentType: 'trucker-hat', sizes: ['S/M','L/XL'], colors: ['Black'] },
  { id: 'h4', title: 'Fitted Hat - Cockfighter', vendor: 'Hillbilly Fight Wear', price: '$45.00', priceNum: 45, image: '/images/products/web/h4-cockfighter-fitted.webp?v=3', type: 'garment', garmentType: 'trucker-hat', sizes: ['S/M','L/XL'], colors: ['Black'] },
  { id: 'h5', title: 'Fitted Hat - HFW', vendor: 'Hillbilly Fight Wear', price: '$45.00', priceNum: 45, image: '/images/products/web/h5-hfw-fitted.webp?v=3', type: 'garment', garmentType: 'trucker-hat', sizes: ['S/M','L/XL'], colors: ['Black'] },
  // h6 Hard Hittin hat removed per request
  { id: 'h7', title: 'Adjustable Hat - Fun Ride', vendor: 'Hillbilly Fight Wear', price: '$35.00', priceNum: 35, image: '/images/products/web/h7-fun-ride-adj.webp?v=3', type: 'garment', garmentType: 'trucker-hat', sizes: ['One Size'], colors: ['Black','White'] },
  { id: 'h8', title: 'Adjustable Hat - HFW', vendor: 'Hillbilly Fight Wear', price: '$35.00', priceNum: 35, image: '/images/products/web/h8-hfw-adj.webp?v=3', type: 'garment', garmentType: 'trucker-hat', sizes: ['One Size'], colors: ['Black'] },
  { id: 'h9', title: 'Adjustable Hat - Cockfighter', vendor: 'Hillbilly Fight Wear', price: '$35.00', priceNum: 35, image: '/images/products/web/h9-cockfighter-adj.webp?v=3', type: 'garment', garmentType: 'trucker-hat', sizes: ['One Size'], colors: ['Black'] },
  { id: 'h10', title: 'Adjustable Hat - GNF', vendor: 'Hillbilly Fight Wear', price: '$35.00', priceNum: 35, image: '/images/products/web/h10-gnf-adj.webp?v=3', type: 'garment', garmentType: 'trucker-hat', sizes: ['One Size'], colors: ['Black','White'] },
  { id: 'h11', title: 'Adjustable Hat - Cockfighter Grey', vendor: 'Hillbilly Fight Wear', price: '$35.00', priceNum: 35, image: '/images/products/web/h11-cockfighter-grey-adj.webp?v=3', type: 'garment', garmentType: 'trucker-hat', sizes: ['One Size'], colors: ['Grey'] },
  { id: 'h12', title: 'Adjustable Hat - Cockfighter Black', vendor: 'Hillbilly Fight Wear', price: '$35.00', priceNum: 35, image: '/images/products/web/h12-cockfighter-black-adj.webp?v=3', type: 'garment', garmentType: 'trucker-hat', sizes: ['One Size'], colors: ['Black'] },
  { id: 'h13', title: 'Fitted Hat - GNF Patriotic', vendor: 'Hillbilly Fight Wear', price: '$45.00', priceNum: 45, image: '/images/products/web/h13-gnf-patriotic-fitted.webp?v=3', type: 'garment', garmentType: 'trucker-hat', sizes: ['S/M','L/XL'], colors: ['Black'] },
]

// DECALS / STICKERS
// image = local graphic for site display; backImage = product photography
export const decals: ShopProduct[] = [
  // DECAL BACK IMAGE MAPPING (verified by visual analysis of each back photo):
  // d1-back-gnf.webp = "Cling to Guns" text, d2-back-hfw.webp = Human Cockfighter rooster,
  // d3-back-thump.webp = "Fun Ride" text, d4-back-funride.webp = "Put It On Em" text,
  // d5-back-cockfighter.webp = "Thump A Stranger" text, d6-back-hcf.webp = "Yes You Can" text,
  // d7-back-thumpin.webp = "Obama Tap" text, d8-back-chm.webp = "CHM" text,
  // d9-back-myob.webp = HFW logo, d10-back-yesyoucan.webp = GNF red/blue letters,
  // d11-back-community.webp = "Thumpin Is Lovin" text, d12-back-goodwood.webp = "Good For Community" text
  { id: 'd1', title: 'Decal - GNF', vendor: 'Hillbilly Fight Wear', price: '$7.00', priceNum: 7, image: '/images/stickers/sticker-gnf.png?v=13', backImage: '/images/products/web/d10-back-yesyoucan.webp', type: 'decal' },
  { id: 'd2', title: 'Decal - Cling to Guns', vendor: 'Hillbilly Fight Wear', price: '$7.00', priceNum: 7, image: '/images/stickers/sticker-your-neck.png?v=13', backImage: '/images/products/web/d1-back-gnf.webp', type: 'decal' },
  { id: 'd3', title: 'Decal - Human Cockfighter', vendor: 'Hillbilly Fight Wear', price: '$7.00', priceNum: 7, image: '/images/stickers/sticker-hcf.png?v=13', backImage: '/images/products/web/d2-back-hfw.webp', type: 'decal' },
  { id: 'd4', title: 'Decal - Fun Ride', vendor: 'Hillbilly Fight Wear', price: '$7.00', priceNum: 7, image: '/images/stickers/sticker-fun-ride.png?v=13', backImage: '/images/products/web/d3-back-thump.webp', type: 'decal' },
  { id: 'd5', title: 'Decal - Put It On Em', vendor: 'Hillbilly Fight Wear', price: '$7.00', priceNum: 7, image: '/images/stickers/sticker-put-it-on-em.png?v=15', backImage: '/images/products/web/d4-back-funride.webp', type: 'decal' },
  { id: 'd6', title: 'Decal - Thump a Stranger', vendor: 'Hillbilly Fight Wear', price: '$7.00', priceNum: 7, image: '/images/stickers/sticker-thump.png?v=13', backImage: '/images/products/web/d5-back-cockfighter.webp', type: 'decal' },
  { id: 'd7', title: 'Decal - Yes You Can', vendor: 'Hillbilly Fight Wear', price: '$7.00', priceNum: 7, image: '/images/stickers/sticker-yes-you-can.png?v=13', backImage: '/images/products/web/d6-back-hcf.webp', type: 'decal' },
  { id: 'd8', title: 'Decal - Obama Tap', vendor: 'Hillbilly Fight Wear', price: '$7.00', priceNum: 7, image: '/images/stickers/sticker-obama-tap.png?v=13', backImage: '/images/products/web/d7-back-thumpin.webp', type: 'decal' },
  { id: 'd9', title: 'Decal - CHM', vendor: 'Hillbilly Fight Wear', price: '$7.00', priceNum: 7, image: '/images/stickers/sticker-cunt.png?v=13', backImage: '/images/products/web/d8-back-chm.webp', type: 'decal' },
  { id: 'd10', title: 'Decal - HFW', vendor: 'Hillbilly Fight Wear', price: '$7.00', priceNum: 7, image: '/images/stickers/sticker-hfw.png?v=13', backImage: '/images/products/web/d9-back-myob.webp', type: 'decal' },
  // d11 'Decal - GNF Red/Blue' (blue/white/ORANGE art, sticker-gnf-redblue.png) REMOVED 2026-11-10: Brad says it is not
  // one of Brian's graphics. Also archived in Shopify. Don't re-add; the real GNF is d1 (red/white/blue).
  { id: 'd12', title: 'Decal - Thumpin Is Lovin', vendor: 'Hillbilly Fight Wear', price: '$7.00', priceNum: 7, image: '/images/stickers/sticker-thumpin-is-lovin.png?v=13', backImage: '/images/products/web/d11-back-community.webp', type: 'decal' },
  { id: 'd13', title: 'Decal - Good for Community', vendor: 'Hillbilly Fight Wear', price: '$7.00', priceNum: 7, image: '/images/stickers/sticker-community.png?v=13', backImage: '/images/products/web/d12-back-goodwood.webp', type: 'decal' },
  { id: 'd14', title: 'Decals - Mind Yown Business', vendor: 'Hillbilly Fight Wear', price: '$7.00', priceNum: 7, image: '/images/stickers/sticker-myob.png?v=15', type: 'decal' },
  { id: 'd15', title: 'Decal - HFW Logo', vendor: 'Hillbilly Fight Wear', price: '$7.00', priceNum: 7, image: '/images/stickers/sticker-hfw-logo.png?v=1', type: 'decal' }
]

// Combined shopProducts for API endpoint and homepage rendering
// Order: mens → womens → kids → hats → decals (matches UI category order)
export const shopProducts: ShopProduct[] = [...mensClothing, ...womensClothing, ...kidsClothing, ...hats, ...decals]

// Per-colour photos (2026-11-25): Grey + White are recoloured from Brian's REAL black photo so cut, fit and
// print position match; Black is that photo cleaned and framed the same. Files: images/products/web/colors/.
// Built by my-assistant notes/hfw-product-colour-views/scripts/run_all.py. Not here: m14 (Espresso/Heather
// Tan), hats, decals. m2: "front" files = its `image` (the print side, really the back; see imageIsBack).
// w7: built from w4's photos (Brian's hot-pink photo is the wrong racerback style) with the ink turned pink.
const COLOR_VIEW_IDS = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12', 'm13',
  'w1', 'w2', 'w3', 'w4', 'w5', 'w6', 'w7', 'k1']
for (const p of shopProducts) {
  if (!COLOR_VIEW_IDS.includes(p.id)) continue
  const img = (c: string, v: string) => `/images/products/web/colors/${p.id}-${c.toLowerCase()}-${v}.webp?v=4`
  p.colorImages = Object.fromEntries((p.colors || []).map((c) => [c, { front: img(c, 'front'), back: img(c, 'back') }]))
}

// Canonical URL slug for a product page: "/product/" + productSlug(p).
// Ends with the id so the route can resolve the product even if the
// title-derived part changes; the route 301s non-canonical slugs.
export function productSlug(p: ShopProduct): string {
  const t = p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  return `${t}-${p.id}`
}

// Featured products for Build Your Own section (internal links, prices reflect base T-shirt cost)
// Only 3 featured: GNF, Human Cockfighter, Thump a Stranger
export const products = [
  { id: 1, title: 'T-Shirt - GNF', vendor: 'Hillbilly Fight Wear', price: '$30.00', image: '/images/stickers/sticker-gnf.png?v=15', url: '/build?garment=tshirt&graphic=gnf' },
  { id: 2, title: 'T-Shirt - Human Cockfighter', vendor: 'Hillbilly Fight Wear', price: '$30.00', image: '/images/stickers/sticker-hcf.png', url: '/build?garment=tshirt&graphic=human-cockfighter' },
  { id: 3, title: 'T-Shirt - Thump a Stranger', vendor: 'Hillbilly Fight Wear', price: '$30.00', image: '/images/stickers/sticker-thump.png', url: '/build?garment=tshirt&graphic=thump-a-stranger' }
]

// Carousel slides
export const slides = [
  { id: 0, image: '/images/slides/slide-cage-coach.webp', title: '', subtitle: '', hasOverlay: false },
  { id: 1, image: '/images/slides/slide-gpg-handshake.webp', title: '', subtitle: '', hasOverlay: false },
  { id: 2, image: '/images/slides/slide-backstage.webp', title: '', subtitle: '', hasOverlay: false },
  { id: 3, image: '/images/slides/slide-cage-grapple.webp', title: '', subtitle: '', hasOverlay: false },
  { id: 4, image: '/images/slides/slide-ring-fight.webp', title: '', subtitle: '', hasOverlay: false },
  { id: 5, image: '/images/slides/slide-bullrider.webp', title: '', subtitle: '', hasOverlay: false }
]

