import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const order = req.nextUrl.searchParams.get("order") || "";
  const base = process.env.APP_BASE_URL || "http://localhost:3000";
  const url = new URL("/success", base);
  if (order) url.searchParams.set("order", order);
  return NextResponse.redirect(url);
}
