import { HttpTypes } from "@medusajs/types"

/**
 * Merchandising flags written by sync-solkast-products.ts onto product
 * metadata: `sold_out` (boolean) and `capsule` ("01" | "02").
 */
export const isSoldOut = (product?: HttpTypes.StoreProduct | null): boolean => {
  const v = product?.metadata?.sold_out
  return v === true || v === "true"
}

/** Active Capsule 02 first, other active pieces next, sold-out pieces last. */
export const merchRank = (product: HttpTypes.StoreProduct): number => {
  if (isSoldOut(product)) return 2
  return String(product.metadata?.capsule ?? "") === "02" ? 0 : 1
}
