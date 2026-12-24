/** Address used in confirmation and password-reset links. */
export const SITE_URL = "https://te-oocouture-21iq.vercel.app";

export function authMessage(message: string) {
  if (/rate limit|only request this after/i.test(message))
    return "The email limit has been reached. Please try again later.";
  if (/not authorized/i.test(message))
    return "We can't send email to this address yet. Please contact TEO-Couture.";
  return message;
}
