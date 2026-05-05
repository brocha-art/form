import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { nombre, apellido, email, telefono, categorias } = body;

  if (!nombre || !email) {
    return NextResponse.json(
      { error: "Nombre y email son obligatorios." },
      { status: 400 }
    );
  }

  // Insert into Supabase
  const { error: dbError } = await supabase.from("waitlist").insert([
    { nombre, apellido, email, telefono, categorias },
  ]);

  if (dbError) {
    if (dbError.code === "23505") {
      return NextResponse.json(
        { error: "Este email ya está registrado." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Error al guardar. Inténtalo de nuevo." },
      { status: 500 }
    );
  }

  // Send notification email
  await resend.emails.send({
    from: "Brocha <no-reply@brocha.art>",
    to: "info@brocha.art",
    subject: "Nuevo registro en lista de espera",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto;">
        <h2 style="color: #7B42CC;">Nuevo registro en lista de espera</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; color: #555; width: 130px;"><strong>Nombre</strong></td>
            <td style="padding: 8px 0; color: #111;">${nombre} ${apellido ?? ""}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #555;"><strong>Email</strong></td>
            <td style="padding: 8px 0; color: #111;">${email}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #555;"><strong>Teléfono</strong></td>
            <td style="padding: 8px 0; color: #111;">${telefono || "—"}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #555;"><strong>Categorías</strong></td>
            <td style="padding: 8px 0; color: #111;">${categorias?.length ? categorias.join(", ") : "—"}</td>
          </tr>
        </table>
      </div>
    `,
  });

  return NextResponse.json({ success: true }, { status: 201 });
}
