
/**
 * @fileOverview TikTok Integration Utilities
 * Handles the generation of the authorization URL for TikTok OAuth.
 */

export const TIKTOK_CONFIG = {
  clientKey: process.env.NEXT_PUBLIC_TIKTOK_CLIENT_KEY || '',
  redirectUri: `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/tiktok/callback`,
  scope: 'user.info.basic,video.list,user.stats',
};

export function getTikTokAuthUrl() {
  const url = new URL('https://www.tiktok.com/v2/auth/authorize/');
  url.searchParams.append('client_key', TIKTOK_CONFIG.clientKey);
  url.searchParams.append('scope', TIKTOK_CONFIG.scope);
  url.searchParams.append('response_type', 'code');
  url.searchParams.append('redirect_uri', TIKTOK_CONFIG.redirectUri);
  // Using a random string for state to prevent CSRF
  url.searchParams.append('state', Math.random().toString(36).substring(7));
  
  return url.toString();
}
