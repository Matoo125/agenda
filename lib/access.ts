import { createRemoteJWKSet, errors, jwtVerify } from 'jose';
import { accessConfig } from './db';

// Kept between requests so Cloudflare's public keys are not fetched every time.
let keys: { origin: string; get: ReturnType<typeof createRemoteJWKSet> } | undefined;

function accessToken(h: Headers) {
  // Access adds the header on the paths it protects. Elsewhere on the site only
  // its cookie is present, which lets the navigation show the Studio link.
  return h.get('cf-access-jwt-assertion')
    || h.get('cookie')?.match(/(?:^|;\s*)CF_Authorization=([^;]+)/)?.[1];
}

/** The email Cloudflare Access signed in, or null unless its token is genuine. */
export async function accessEmail(h: Headers): Promise<string | null> {
  const token = accessToken(h);
  if (!token) return null;
  const config = accessConfig();
  if (!config) {
    console.error('Studio sign-in needs ACCESS_TEAM_DOMAIN and ACCESS_AUD.');
    return null;
  }
  try {
    const { origin } = new URL(config.teamDomain);
    if (keys?.origin !== origin) {
      keys = { origin, get: createRemoteJWKSet(new URL('/cdn-cgi/access/certs', origin)) };
    }
    const { payload } = await jwtVerify(token, keys.get, {
      issuer: origin,
      audience: config.audience,
      algorithms: ['RS256'],
      requiredClaims: ['exp'],
    });
    return typeof payload.email === 'string' ? payload.email : null;
  } catch (error) {
    // Expired sessions are routine; anything else may be a setup problem.
    if (!(error instanceof errors.JWTExpired)) console.error('Cloudflare Access token rejected:', error);
    return null;
  }
}
