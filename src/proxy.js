import { NextResponse } from "next/server";

// This function can be marked `async` if using `await` inside
export function proxy(request) {
  const dummyUserData = {
    role: "user",
    email: "test@damin.com",
  };

  let isSevicesPage = request.nextUrl.pathname.startsWith("/services");
  let isAdmin = dummyUserData.role == "admin";
  if (isSevicesPage && !isAdmin) {
    // return NextResponse.rewrite(new URL("/login", request.url));
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}
