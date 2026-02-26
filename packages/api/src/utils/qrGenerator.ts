import { v4 as uuidv4 } from "uuid";

/**
 * Generates a unique session token and QR payload for TV session linking.
 */
export const generateSessionData = () => {
  const sessionToken = uuidv4();
  const qrPayload = JSON.stringify({
    token: sessionToken,
    ts: Date.now(),
  });

  return { sessionToken, qrPayload };
};
