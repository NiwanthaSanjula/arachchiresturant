import mongoose, { Model, Schema } from "mongoose";

export interface IOrderItem {
    product: mongoose.Types.ObjectId;
    name: string;
    price: number;
    qty: number;
    image: string;
}


export interface IOrder extends Document {
    user: mongoose.Types.ObjectId;
    items: IOrderItem[];
    total: number;
    deliveryFee: number;
    status: "pending" | "preparing" | "delivered" | "cancelled";
    paymentMethod: "card" | "cod";
    paymentStatus: "unpaid" | "paid" | "refunded";
    address: string;
    stripeSessionId?: string;
    createdAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>({
    product: {
        type: Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    qty: { type: Number, required: true, min: 1 },
    image: { type: String, required: true },
});

const OrderSchema = new Schema<IOrder>(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },
        items: {
            type: [OrderItemSchema],
            validate: {
                // Custom validation: an order must have at least one item
                validator: (items: IOrderItem[]) => items.length > 0,
                message: "Order must have at least one item",
            },
        },
        total: {
            type: Number,
            required: true,
            min: [0, "Total cannot be negative"]
        },
        deliveryFee: {
            type: Number,
            required: true,
            min: [0, "Delivery fee cannot be negative"]
        },
        status: {
            type: String,
            enum: ["pending", "preparing", "delivered", "cancelled"],
            default: "pending",
        },
        paymentMethod: {
            type: String,
            enum: ["card", "cod"],
            required: true,
        },
        paymentStatus: {
            type: String,
            enum: ["unpaid", "paid", "refunded"],
            default: "unpaid",
        },
        stripeSessionId: {
            type: String,
            unique: true,
            sparse: true // only index non-null values
        },
        address: {
            type: String,
            required: [true, "Delivery address is required"],
            trim: true,
        },
    },
    { timestamps: true }
);

const Order: Model<IOrder> = mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);

export default Order;

