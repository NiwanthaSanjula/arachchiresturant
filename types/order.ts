export interface IOrderItemClient {
    product: string;
    name: string;
    price: number;
    qty: number;
    image: string;
}

export interface IOrderClient {
    _id: string;
    items: IOrderItemClient[];
    total: number;
    deliveryFee: number;
    status: "pending" | "preparing" | "delivered" | "cancelled";
    paymentMethod: "card" | "cod";
    paymentStatus: "unpaid" | "paid" | "refunded";
    address: string;           // formatted address string stored on order
    stripeSessionId?: string;
    createdAt: string;
}