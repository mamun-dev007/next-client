import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

const privateRoutes = ["/private", "/dashboard", "/tutorial"];
const adminRoutes = ["/tutorial"];
export async function proxy(req) {
  const token = await getToken({ req });
  const reqPath = req.nextUrl.pathname;
  const isAuthenticated = Boolean(token);
  const isUser = token?.role === "user";

  const isAdmin = token?.role === "admin";

  const isPrivate = privateRoutes.some((route) => reqPath.startsWith(route));

  const isAdminRoute = adminRoutes.some((route) => reqPath.startsWith(route));
  if (!isAuthenticated && isPrivate) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", reqPath);
    return NextResponse.redirect(loginUrl);
  }
  if (isAuthenticated && !isAdmin && isAdminRoute) {
    return NextResponse.redirect(new URL("/forbidden", req.url));
  }
  console.log({ isAuthenticated, isUser, isAdmin });

  return NextResponse.next();
}

export const config = {
  matcher: ["/private/:path*", "/dashboard/:path*", "/tutorials/:path*"],
};
