
import { NextRequest, NextResponse } from 'next/server';

/**
 * @fileOverview TikTok OAuth Callback Route
 * This route handles the response from TikTok after the user authorizes the app.
 */

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');
  const error = searchParams.get('error');

  if (error) {
    return NextResponse.redirect(new URL('/connect?error=' + error, request.url));
  }

  if (!code) {
    return NextResponse.redirect(new URL('/connect?error=no_code', request.url));
  }

  // In a real production app, you would exchange the 'code' for an access token
  // using the TIKTOK_CLIENT_SECRET on the server side here.
  // Then you would save it to Firestore for the authenticated user.
  
  // For now, we redirect back to the connect page with a success flag
  return NextResponse.redirect(new URL('/connect?success=true', request.url));
}
