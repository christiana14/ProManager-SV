import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Esta lógica se manejará en el cliente con el auth store
  // El middleware solo se usa para redirecciones básicas si es necesario
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/calendar/:path*", "/projects/:path*", "/settings/:path*"],
};

