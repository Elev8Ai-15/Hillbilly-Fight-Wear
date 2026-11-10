// Self-check for validateCart: unknown/missing products and tampered prices must be refused.
// Run: npx tsx scripts/check_cart_validation.mts
import assert from 'node:assert/strict'
import { validateCart } from '../src/utils/pricing.ts'

const tee = { productId: 'm3', title: 'T-Shirt - HFW Classic', price: 30, qty: 2 }
assert.equal(validateCart([tee]).valid, true, 'real product at catalog price is accepted')
assert.equal(validateCart([{ ...tee, productId: 'd11', price: 0.01 }]).valid, false, 'removed product refused')
assert.equal(validateCart([{ ...tee, productId: 'zzz' }]).valid, false, 'unknown product refused')
assert.equal(validateCart([{ ...tee, productId: undefined }]).valid, false, 'missing productId refused')
assert.equal(validateCart([{ ...tee, price: 0.01 }]).valid, false, 'tampered price refused')
console.log('check_cart_validation: PASS')
