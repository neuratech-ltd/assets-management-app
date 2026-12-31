import jwt, { type SignOptions } from "jsonwebtoken";

type JwtExpiry = Exclude<SignOptions["expiresIn"], number | undefined>;

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET must be set");
  }
  return secret;
}

function isJwtExpiry(value: string): value is JwtExpiry {
  return /^\d+(?:\.\d+)?\s*(?:ms|s|sec(?:ond)?s?|m|min(?:ute)?s?|h|hr(?:our)?s?|d|days?|w|weeks?|y|yrs?|years?)$/i.test(value);
}

function getJwtExpiry(): JwtExpiry {
  const expiry = process.env.JWT_EXPIRES_IN || "7d";
  if (!isJwtExpiry(expiry)) {
    throw new Error("JWT_EXPIRES_IN must be a valid duration");
  }
  return expiry;
}

export function signToken(payload: Record<string, any>) {
  return jwt.sign(payload, getJwtSecret(), {
    expiresIn: getJwtExpiry(),
  });
}

export function verifyToken(token: string) {
  const secret = getJwtSecret();
  try {
    return jwt.verify(token, secret);
  } catch (err) {
    throw new Error("Invalid token or expired");
  }
}
