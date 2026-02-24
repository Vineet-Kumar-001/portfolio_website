import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();
  const email = String(formData.get("email") ?? "");
  const message = String(formData.get("message") ?? "");

  if (!email || !message) {
    return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
  }

  // TODO: Plug in SendGrid (or any email provider) here.
  // Example shape (pseudo-code):
  // await sendGridClient.send({
  //   to: "vineetkumarjee06@gmail.com",
  //   from: "portfolio@example.com",
  //   subject: `New portfolio contact from ${email}`,
  //   text: message,
  // });

  return NextResponse.redirect(new URL("/?sent=1", request.url), {
    status: 303
  });
}

