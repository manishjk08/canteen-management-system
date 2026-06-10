export const refreshCookieOptions = {
  httpOnly: true,
  secure: false, //set true in production 
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
};