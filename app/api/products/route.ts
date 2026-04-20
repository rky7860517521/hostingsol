import db from "@/lib/db";
export async function GET() {
  const [rows] = await db.query("SELECT * FROM customers");
  return Response.json(rows);
}


export async function POST(req: Request) {
  const formData = await req.formData();

  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  await db.query(
    "INSERT INTO customers (c_name, c_email, c_address) VALUES (?, ?, ?)",
    [name, email, message]
  );

 // ✅ Redirect with query message
  return Response.redirect(
    new URL("/contact?success=Message sent successfully", req.url)
  );
}