import { AUTH_ROUTES, DEFAULT_LOGIN_REDIRECT } from "@/constants/routes";

export const getSafeRedirectUrl = (redirectUrl: string | null) => {
   if (
      redirectUrl?.startsWith('/') &&
      !redirectUrl.startsWith('//') &&
      !redirectUrl.startsWith('/\\') &&
      !AUTH_ROUTES.includes(redirectUrl.split('?')[0])
   ) {
      return redirectUrl;
   }
   return DEFAULT_LOGIN_REDIRECT;
};