// Stripe calls this endpoint after a payment is completed
// We create the Order here - only after payment is confirmed
// This must be an API route (not a server action) because Stripe sends
// raw HTTP POST request with a special signature header.

import { connectDB } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import Order from "@/models/Order";
import Product from "@/models/Product";
import { CartItem } from "@/store/cartStore";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";


export async function POST(req: NextRequest) {
    const body = await req.text(); // raw body as string
    const signature = req.headers.get("stripe-signature");

    if (!signature) {
        return NextResponse.json({ error: "missing signature" }, { status: 400 });
    }

    let event;

    try {
        // Verify the event came from Stripe ( not a fake request)
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        );
    } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Unknown error";
        console.error("Webhook signature verification failed: ", errorMessage);
        return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
    }

    // Only handle the checkout completed event
    if (event.type === "checkout.session.completed") {
        const session = event.data.object as Stripe.Checkout.Session

        // Guard: only process if payment was actually collected
        if (session.payment_status !== "paid") {
            return NextResponse.json({ received: true });
        }

        const { userId, address, deliveryFee, items: itemsJson } = session.metadata!;
        const items: CartItem[] = JSON.parse(itemsJson);

        const subtotal = items.reduce(
            (sum: number, item: CartItem) => sum + item.price * item.qty, 0
        );
        const fee = parseFloat(deliveryFee);
        const total = subtotal + fee;

        await connectDB();

        // Check we haven't already processed this session ( idempotency )
        // Stripe can send webhooks more than once for the same event
        const existing = await Order.findOne({
            stripeSessionId: session.id
        });

        if (!existing) {
            await Order.create({
                user: userId,
                items: items.map((item: CartItem) => ({
                    product: item.id,
                    name: item.name,
                    price: item.price,
                    qty: item.qty,
                    image: item.image
                })),
                total,
                deliveryFee: fee,
                address,
                paymentMethod: "card",
                paymentStatus: "paid",
                status: "pending",
                stripeSessionId: session.id,
            });

            await Promise.all(
                items.map((item: { id: string; qty: number }) =>
                    Product.findByIdAndUpdate(item.id, {
                        $inc: { salesCount: item.qty },
                    })
                )
            );
        }
    }

    return NextResponse.json({ received: true });
}