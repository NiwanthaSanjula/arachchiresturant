"use server"

import z from "zod"
import { auth } from "../auth";
import { stripe } from "../stripe";
import { calculateDeliveryFee } from "../pricing";
import { connectDB } from "../db";
import Order from "@/models/Order";
import Product from "@/models/Product";

// Validation_________________________________________________________________________________________
const placeOrderSchema = z.object({
    items: z.array(
        z.object({
            id: z.string(),
            name: z.string(),
            price: z.number().positive(),
            image: z.string(),
            qty: z.number().int().positive(),
        })
    ).min(1, "Cart is empty"),
    address: z.string().min(5, "Address is required"),
    paymentMethod: z.enum(["card", "cod"]),
})

export type PlaceOrderInput = z.infer<typeof placeOrderSchema>;

// Place order________________________________________________________________________________________
// for COD -> create order in immeadiately, returns orderId
// for card -> creates a Stripe Checkout session, returns the stripe URL Orderder is created after stripe confirms payment via webhook
export async function placeOrder(input: PlaceOrderInput) {
    const session = await auth();
    if (!session) return { success: false, message: "Please log in first" };

    const parsed = placeOrderSchema.safeParse(input);
    if (!parsed.success) {
        return {
            success: false,
            message: parsed.error.issues[0].message,
        };
    }

    const { items, address, paymentMethod } = parsed.data;

    // Calculate totals server side
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = calculateDeliveryFee(subtotal);
    const total = subtotal + deliveryFee;

    await connectDB();

    // --- Cach on delivery ---
    if (paymentMethod === "cod") {
        const order = await Order.create({
            user: session.user.id,
            items: items.map((item) => ({
                product: item.id,
                name: item.name,
                price: item.price,
                qty: item.qty,
                image: item.image
            })),
            total,
            deliveryFee,
            address,
            paymentMethod: "cod",
            paymentStatus: "unpaid",
            status: "pending"
        });
        await Promise.all(
            items.map((item) =>
                Product.findByIdAndUpdate(item.id, {
                    $inc: { salesCount: item.qty },
                })
            )
        );

        return {
            success: true,
            paymentMethod: "cod",
            orderId: order._id.toString(),
        }
    }

    // --- Stripe payment ---
    // Create a Stripe checkout session
    // We do not create the Order yet -  we wait for the webhook confirmation
    // This prevents orders being created for failed/abandoned payments
    const stripeSession = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "payment",
        // Pass all orders data in metadata so the webhook can recreate it
        metadata: {
            userId: session.user.id,
            address,
            deliveryFee: deliveryFee.toString(),
            // Stripe metadata values must be string, max 500 chars per value
            items: JSON.stringify(
                items.map((item) => ({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    qty: item.qty,
                    image: item.image
                }))
            )
        },
        line_items: [
            // One line item per product
            ...items.map((item) => ({
                price_data: {
                    currency: "usd",
                    unit_amount: Math.round(item.price * 100), // Stripe uses cents
                    product_data: {
                        name: item.name,
                        images: [item.image],
                    },
                },
                quantity: item.qty,
            })),
            // Delivery fee as a separate line item (only if applicable)
            ...(deliveryFee > 0
                ? [
                    {
                        price_data: {
                            currency: "usd",
                            unit_amount: Math.round(deliveryFee * 100),
                            product_data: { name: "Delivery Fee" },
                        },
                        quantity: 1,
                    }
                ]
                : []),
        ],
        success_url: `${process.env.NEXTAUTH_URL}/order-success?session_id={CHECKOUR_SESSION_ID}`,
        cancel_url: `${process.env.NEXTAUTH_URL}/cart?cancelled=true`,
    });

    return {
        success: true,
        paymentMethod: "card",
        stripeUrl: stripeSession.url, // Redirect user to this url
    };
}


// Get current users orders________________________________________________________________________________
export async function getMyOrders() {
    const session = await auth();
    if (!session) return { success: false, data: [] };

    await connectDB();

    const orders = await Order.find({ user: session.user.id })
        .sort({ createdAt: -1 })
        .lean();

    return { success: true, data: JSON.parse(JSON.stringify(orders)) };
}