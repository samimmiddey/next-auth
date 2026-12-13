import authConfig from "./auth.config";
import NextAuth from "next-auth";
import { API_AUTH_PREFIX, AUTH_ROUTES, DEFAULT_LOGIN_REDIRECT, PUBLIC_ROUTES } from "./constants/routes";

const { auth } = NextAuth(authConfig);
export const proxy = auth(async function proxy(req) {
   const isLoggedIn = !!req.auth;
   const { nextUrl } = req;
   const { pathname } = req.nextUrl;

   const isApiAuthRoute = pathname.startsWith(API_AUTH_PREFIX);
   const isPublicRoute = PUBLIC_ROUTES.includes(pathname);
   const isAuthRoute = AUTH_ROUTES.includes(pathname);

   // Check if its an API route
   if (isApiAuthRoute) return;

   // Check if it's an auth route
   if (isAuthRoute) {
      if (isLoggedIn) {
         return Response.redirect(new URL(DEFAULT_LOGIN_REDIRECT, nextUrl));
      }
      return;
   }

   // Check if user is not logged in and check if the route is not public
   if (!isLoggedIn && !isPublicRoute) {
      return Response.redirect(new URL('/login', nextUrl));
   }

   return;
});

export const config = {
   matcher: [
      // Skip Next.js internals and all static files, unless found in search params
      '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
      // Always run for API routes
      '/(api|trpc)(.*)'
   ],
};