import { validToken } from "../Services/Authentication.js";

export const checkForAuthenticationCookie = (cookieName) => {
  return (req, res, next) => {
    const token = req.cookies[cookieName];

    if (!token) {
      req.user = null;
      return next();
    }

    try {
      const userPayload = validToken(token);
      req.user = userPayload; // ✅ THIS IS THE FIX
    } catch (error) {
      req.user = null;
    }

    next();
  };
};
