
import { NextResponse } from "next/server";
import { Resend } from "resend";


const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const material = String(formData.get("material") || "").trim();
    const customMaterial = String(formData.get("customMaterial") || "").trim();
    const color = String(formData.get("color") || "").trim();
    const customColor = String(formData.get("customColor") || "").trim();
    const quantity = Number(formData.get("quantity"));

    const file = formData.get("file");

    if (!name || !email || !description || !material || !color) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10000) {
      return NextResponse.json(
        { error: "Please enter a valid quantity." },
        { status: 400 }
      );
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254
    ) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (
      description.length > 5000 ||
      name.length > 120 ||
      material.length > 100 ||
      color.length > 100
    ) {
      return NextResponse.json(
        { error: "Some fields are too long." },
        { status: 400 }
      );
    }

    if (material === "Other" && !customMaterial) {
      return NextResponse.json(
        { error: "Please specify your preferred material." },
        { status: 400 }
      );
    }

    if (color === "Other" && !customColor) {
      return NextResponse.json(
        { error: "Please specify your preferred color." },
        { status: 400 }
      );
    }

    let attachment:
      | { filename: string; content: Buffer }
      | undefined;

    if (file && file instanceof File && file.size > 0) {
      const extension = file.name.split(".").pop()?.toLowerCase();

      if (!["stl", "3mf"].includes(extension || "")) {
        return NextResponse.json(
          { error: "Only STL and 3MF files are accepted." },
          { status: 400 }
        );
      }

      // Keep email attachments small; larger files need a separate upload service.
      if (file.size > 15 * 1024 * 1024) {
        return NextResponse.json(
          { error: "The file must be smaller than 15 MB." },
          { status: 400 }
        );
      }

      const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");

      attachment = {
        filename: safeFileName,
        content: Buffer.from(await file.arrayBuffer()),
      };
    }

    const { error } = await resend.emails.send({
    from: "SAGE Website <contact@sage3d.si>",
to: ["sage3dprint@gmail.com"],
      replyTo: email,
      subject: `New 3D Printing Quote Request – ${name}`,
      text: `
New quote request

Name: ${name}
Email: ${email}
Material: ${material === "Other" ? customMaterial : material}
Color: ${color === "Other" ? customColor : color}
Quantity: ${quantity}

Description:
${description}

File attached: ${attachment ? attachment.filename : "No file uploaded"}
      `,
      attachments: attachment ? [attachment] : [],
    });

if (error) {
  console.error("Resend error:", JSON.stringify(error, null, 2));

  return NextResponse.json(
    {
      error: "Could not send your request.",
      details: error.message,
    },
    { status: 500 }
  );
}

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Quote request error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
