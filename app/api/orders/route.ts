import { EUROPEAN_COUNTRIES } from "../../../lib/countries";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { products } from "../../../lib/products";

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const {
      name,
      email,
      phone,
      address,
      city,
      postalCode,
      country,
      notes,
      paymentMethod,
      items,
    } = data;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      email.trim().length < 6 ||
email.trim().length > 254 ||
!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof phone !== "string" ||
      !phone.trim() ||
      typeof address !== "string" ||
      !address.trim() ||
      typeof city !== "string" ||
      !city.trim() ||
      typeof postalCode !== "string" ||
      !postalCode.trim() ||
     typeof country !== "string" ||
!EUROPEAN_COUNTRIES.includes(
  country.trim() as (typeof EUROPEAN_COUNTRIES)[number]
) ||
      !Array.isArray(items) ||
      items.length === 0 ||
      items.length > 50 ||
      paymentMethod !== "cash_on_delivery"
    ) {
      return NextResponse.json(
        { error: "Please check your order details." },
        { status: 400 }
      );
    }

    let total = 0;
    const orderItems = [];

    for (const item of items) {
      if (
        !item ||
        typeof item.id !== "string" ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 99
      ) {
        return NextResponse.json(
          { error: "Invalid product information." },
          { status: 400 }
        );
      }

      const product = products[item.id];

      if (!product) {
        return NextResponse.json(
          { error: "Product not found." },
          { status: 400 }
        );
      }

      const itemTotal = product.price * item.quantity;
      total += itemTotal;

      orderItems.push({
        name: product.name,
        quantity: item.quantity,
        price: product.price,
        total: itemTotal,
        color:
          typeof item.color === "string"
            ? item.color.slice(0, 50)
            : "",
      });
    }

    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safePhone = escapeHtml(phone.trim());
    const safeAddress = escapeHtml(address.trim());
    const safeCity = escapeHtml(city.trim());
    const safePostalCode = escapeHtml(postalCode.trim());
    const safeCountry = escapeHtml(country.trim());

    const safeNotes =
      typeof notes === "string"
        ? escapeHtml(notes.trim().slice(0, 1000))
        : "";

    const itemsHtml = orderItems
      .map(
        (item) => `
          <tr>
            <td>${escapeHtml(item.name)}</td>
            <td>${item.quantity}</td>
            <td>${item.price.toFixed(2)} €</td>
            <td>${item.total.toFixed(2)} €</td>
            <td>${escapeHtml(item.color || "Not specified")}</td>
          </tr>
        `
      )
      .join("");

    // 1. Email to SAGE
    const { error: adminError } = await resend.emails.send({
      from: "SAGE Website <contact@sage3d.si>",
      to: ["sage3dprint@gmail.com"],
      replyTo: email.trim(),
      subject: `New SAGE Order - ${name.trim()}`,
      html: `
        <h1>New SAGE Order</h1>

        <h2>Customer</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Phone:</strong> ${safePhone}</p>

        <h2>Delivery Address</h2>
        <p>${safeAddress}</p>
        <p>${safePostalCode}, ${safeCity}</p>
        <p>${safeCountry}</p>
        <p><strong>Notes:</strong> ${safeNotes || "None"}</p>

        <h2>Products</h2>
        <table border="1" cellpadding="8" cellspacing="0">
          <thead>
            <tr>
              <th>Product</th>
              <th>Quantity</th>
              <th>Unit price</th>
              <th>Total</th>
              <th>Color</th>
            </tr>
          </thead>
          <tbody>${itemsHtml}</tbody>
        </table>

        <h2>Order Total: ${total.toFixed(2)} €</h2>
        <p><strong>Payment:</strong> Cash on Delivery</p>
        <p><strong>Shipping:</strong> To be confirmed separately</p>
      `,
    });

    if (adminError) {
      console.error("Resend admin order error:", adminError);

      return NextResponse.json(
        { error: "Could not send your order. Please try again." },
        { status: 500 }
      );
    }

    // 2. Confirmation email to customer
    const { error: customerError } = await resend.emails.send({
      from: "SAGE Website <contact@sage3d.si>",
      to: [email.trim()],
      subject: "We received your SAGE order",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 650px; margin: auto; color: #263B20; line-height: 1.6;">
          <h1 style="letter-spacing: 3px;">SAGE</h1>

          <h2>Thank you for your order, ${safeName}!</h2>

          <p>We have successfully received your order.
          Our team will contact you to confirm your order and delivery details.</p>

          <h2>Order Summary</h2>

          <table style="width: 100%; border-collapse: collapse;" cellpadding="10">
            <thead>
              <tr style="background: #F5F3EC; text-align: left;">
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              ${orderItems.map((item) => `
                <tr>
                  <td>
                    ${escapeHtml(item.name)}
                    <br />
                    <small>Color: ${escapeHtml(item.color || "Not specified")}</small>
                  </td>
                  <td>${item.quantity}</td>
                  <td>${item.total.toFixed(2)} €</td>
                </tr>
              `).join("")}
            </tbody>
          </table>

          <h2>Total: ${total.toFixed(2)} €</h2>

          <p><strong>Payment method:</strong> Cash on Delivery</p>
          <p><strong>Shipping:</strong> To be confirmed separately</p>

          <hr style="border: 0; border-top: 1px solid #ddd;" />

          <p>Thank you for choosing SAGE 3D PRINTING & DESIGN.</p>
          <p style="font-size: 12px; color: #777;">
            This is an automatic confirmation that your order was received.
          </p>
        </div>
      `,
    });

    if (customerError) {
      console.error("Resend customer confirmation error:", customerError);

      return NextResponse.json({
        success: true,
        confirmationEmailSent: false,
      });
    }

    return NextResponse.json({
      success: true,
      confirmationEmailSent: true,
    });
  } catch (error) {
    console.error("Order API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
