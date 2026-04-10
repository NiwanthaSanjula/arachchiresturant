export const DELIVERY_FEE = parseFloat(process.env.NEXT_PUBLIC_DELIVERY_FEE || "3.00");
export const FREE_DELIVERY_THRESHOLD = parseFloat(
    process.env.NEXT_PUBLIC_FREE_DELIVERY_THRESHOLD || "30.00"
);

export function calculateDeliveryFee(subtotal: number): number {
    return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
}
