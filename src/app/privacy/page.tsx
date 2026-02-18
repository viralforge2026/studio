
"use client";

/**
 * @fileOverview Public Privacy Policy page for TikTok validation.
 * Rendered as a simple, clean page accessible without authentication.
 */

export default function PrivacyPage() {
  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      background: '#0b0b14',
      color: '#ffffff',
      minHeight: '100vh',
      width: '100%'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: 'auto',
        padding: '40px 20px',
        lineHeight: '1.6'
      }}>
        <h1 style={{ color: '#ff2d55' }}>Privacy Policy</h1>
        <p>Effective Date: 2025</p>

        <h2 style={{ marginTop: '30px', color: '#00d4ff' }}>1. Information We Collect</h2>
        <p>We collect account information such as email and username when users register.</p>

        <h2 style={{ marginTop: '30px', color: '#00d4ff' }}>2. TikTok Data</h2>
        <p>When users connect TikTok, we access public metrics such as followers, engagement rate, and video statistics.</p>

        <h2 style={{ marginTop: '30px', color: '#00d4ff' }}>3. Data Usage</h2>
        <p>Data is used strictly for analytics and content optimization inside the ViralForge platform.</p>

        <h2 style={{ marginTop: '30px', color: '#00d4ff' }}>4. Data Storage</h2>
        <p>User data is securely stored using Firebase services.</p>

        <h2 style={{ marginTop: '30px', color: '#00d4ff' }}>5. Third-Party Services</h2>
        <p>ViralForge integrates with TikTok API for analytics purposes only.</p>

        <h2 style={{ marginTop: '30px', color: '#00d4ff' }}>6. Contact</h2>
        <p>Email: contact@viralforge.app</p>
      </div>
    </div>
  );
}
