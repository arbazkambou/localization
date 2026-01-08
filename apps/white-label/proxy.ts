import { auth } from "@workspace/core/lib/NextAuth";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/sim-buy-thank-you/") {
    const cookieStore = await cookies();
    const isPurchase = cookieStore.get("isPurchase")?.value;
    if (isPurchase !== "true") {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  const session = await auth();

  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/etc/:path*", "/refill", "/my-esims/:path*", "/sim-buy-thank-you"],
};
