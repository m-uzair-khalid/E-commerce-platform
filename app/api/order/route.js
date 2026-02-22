import connectDB from "@/db/connectDB";
import Order from "@/models/Order";
import { uuidv4 } from "uuidv7";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import emailjs from '@emailjs/browser'
import { Resend } from 'resend';
export async function POST(req) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const generatedOrderId = uuidv4();
    const session = await getServerSession(authOptions);
    if (session) {
        try {
            await connectDB();
            const body = await req.json();
            const { form, cartDataBackend } = body;
            console.log(cartDataBackend)
            const sellerId = cartDataBackend[0].sellerId
            const orderItems = cartDataBackend.map(item => ({
                title: item.title,
                category: item.category,
                description: item.description,
                price: Number(item.price),
                quantity: Number(item.quantity || 1),
                images: item.images,
            }));
            const totalAmount = orderItems.reduce((total, item) =>
                total + item.price * item.quantity, 0
            );
            //get seller id from prodcuts
            const newOrder = new Order({
                userId: session.user.id,
                orderId: generatedOrderId,
                sellerId: sellerId,
                name: form.name,
                email: form.email,
                address: form.address,
                city: form.city,
                province: form.province,
                phone: Number(form.phone),
                orderItems,
                totalAmount,
            })
            await newOrder.save();
            // format products for email
            //             const formattedOrders = orderItems.map(item =>
            //                 `<li>${item.title} x${item.quantity} - $${item.price}</li>`
            //             ).join("");

            //             await resend.emails.send({
            //                 from: "onboarding@resend.dev",
            //                 to: form.email,
            //                 subject: `Order Confirmation - ${generatedOrderId}`,
            //                 html: `
            //     <div style="font-family: Arial, sans-serif;">
            //       <h2>Thank you for your order, ${form.name}!</h2>
            //       <p><strong>Order ID:</strong> ${generatedOrderId}</p>
            //       <p><strong>Total Amount:</strong> $${totalAmount}</p>

            //       <h3>Shipping Details:</h3>
            //       <p>
            //         ${form.address}<br/>
            //         ${form.city}, ${form.province}
            //       </p>

            //       <h3>Items Ordered:</h3>
            //       <ul>
            //         ${formattedOrders}
            //       </ul>

            //       <br/>
            //       <p>We’ll notify you once your order ships 🚀</p>
            //     </div>
            //   `,
            //             });
            return NextResponse.json({ success: true, error: false, message: "Order is placed Successfully!" })
        } catch (error) {
            console.log(error)
            return NextResponse.json({ success: false, error: true, message: "There was an error placing the order!" })
        }

    }
    else {
        try {
            await connectDB();
            const body = await req.json();
            const { form, cartDataLocal } = body;
            console.log(cartDataLocal)
            const sellerId = cartDataLocal[0].sellerId
            const orderItems = cartDataLocal.map(item => ({
                title: item.title,
                category: item.category,
                description: item.description,
                price: Number(item.price),
                quantity: Number(item.quantity || 1),
                images: item.images,
            }));
            const totalAmount = orderItems.reduce((total, item) =>
                total + item.price * item.quantity, 0
            );
            //get seller id from prodcuts
            const newOrder = new Order({
                orderId: generatedOrderId,
                sellerId: sellerId,
                name: form.name,
                email: form.email,
                address: form.address,
                city: form.city,
                province: form.province,
                phone: Number(form.phone),
                orderItems,
                totalAmount,
            })
            await newOrder.save();
            // format products for email
            const formattedOrders = orderItems.map(item =>
                `<li>${item.title} x${item.quantity} - $${item.price}</li>`
            ).join("");

            await resend.emails.send({
                from: "onboarding@resend.dev",
                to: form.email,
                subject: `Order Confirmation - ${generatedOrderId}`,
                html: `
    <div style="font-family: Arial, sans-serif;">
      <h2>Thank you for your order, ${form.name}!</h2>
      <p><strong>Order ID:</strong> ${generatedOrderId}</p>
      <p><strong>Total Amount:</strong> $${totalAmount}</p>

      <h3>Shipping Details:</h3>
      <p>
        ${form.address}<br/>
        ${form.city}, ${form.province}
      </p>

      <h3>Items Ordered:</h3>
      <ul>
        ${formattedOrders}
      </ul>

      <br/>
      <p>We’ll notify you once your order ships 🚀</p>
    </div>
  `,
            });
            return NextResponse.json({ success: true, error: false, message: "Order is placed Successfully!" })
        } catch (error) {
            console.log(error)
            return NextResponse.json({ success: false, error: true, message: "There was an error placing the order!" })
        }
    }
}
export async function GET() {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ message: "Unauthorized", error: true, success: false });
    }
    try {
        await connectDB();
        const placedOrders = await Order.find({ sellerId: session.user.id }).lean()
        return NextResponse.json(placedOrders);
    } catch (error) {
        console.log(error)
        return NextResponse.json({ message: error, error: true, success: false });
    }
}