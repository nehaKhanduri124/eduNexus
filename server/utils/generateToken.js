import jwt from "jsonwebtoken";

export const generateToken = (res, user, message) => {
  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  // Cookie options (different for dev & prod)
  const isProduction = process.env.NODE_ENV === "production";
  // IMPORTANT: SameSite=None requires Secure=true; browsers will block otherwise.
  // Since local dev typically runs over http, prefer Lax in development.
  res.cookie("token", token, {
    httpOnly: true,
    secure: isProduction, // only true in production (https)
    sameSite: isProduction ? "none" : "lax", // None+Secure in prod, Lax in dev
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  });

  return res.status(200).json({
    success: true,
    message,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      photoUrl: user.photoUrl || null,
    },
  });
};
