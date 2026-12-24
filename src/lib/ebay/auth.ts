import "server-only";

type EbayTokenResponse = {
  access_token: string;
  expires_in: number;
  token_type: string;
};

let cachedToken: string | null = null;
let expiresAt = 0;

export async function getEbayAccessToken(): Promise<string> {
  // should generate new token before old one expires?
  // const offset = 60000;
  const MILLISECONDS_PER_SECOND = 1000;

  if (cachedToken && Date.now() < expiresAt) {
    return cachedToken;
  }

  const clientId = process.env.EBAY_CLIENT_ID;
  const clientSecret = process.env.EBAY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Missing eBay API credentials.");
  }

  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString(
    "base64",
  );

  const response = await fetch(
    "https://api.ebay.com/identity/v1/oauth2/token",
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        scope: "https://api.ebay.com/oauth/api_scope",
      }),
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(`Failed to retrieve eBay access token: ${response.status}`);
  }

  const data: EbayTokenResponse = await response.json();

  cachedToken = data.access_token;
  expiresAt = Date.now() + data.expires_in * MILLISECONDS_PER_SECOND;

  return cachedToken;
}
