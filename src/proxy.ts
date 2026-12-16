import authConfig from "./auth.config";
import NextAuth from "next-auth";
import { API_AUTH_PREFIX, AUTH_ROUTES, PUBLIC_ROUTES } from "./constants/routes";
import { getSafeRedirectUrl } from "./utils/check-redirect-url";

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
         const redirectUrl = getSafeRedirectUrl(nextUrl.searchParams.get('redirect_url'));

         return Response.redirect(new URL(redirectUrl, nextUrl));
      }
      return;
   }

   // Check if user is not logged in and check if the route is not public
   if (!isLoggedIn && !isPublicRoute) {
      const loginUrl = new URL('/login', req.url);
      const currentPath = nextUrl.pathname + req.nextUrl.search;
      loginUrl.searchParams.set('redirect_url', currentPath);

      return Response.redirect(loginUrl);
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