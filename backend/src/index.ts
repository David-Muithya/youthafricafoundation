/**
 * Youth Africa Foundation API
 * Cloudflare Worker
 */

export interface Env {
  // Environment Variables
  MPESA_CONSUMER_KEY: string;
  MPESA_CONSUMER_SECRET: string;
  MPESA_PASSKEY: string;
  MPESA_SHORTCODE: string;
  MPESA_ENVIRONMENT: 'sandbox' | 'production';
  RESEND_API_KEY: string;
  SENTRY_DSN: string;
  POSTHOG_API_KEY: string;
  JWT_SECRET: string;
  ALLOWED_ORIGIN: string;
  
  // KV Namespaces
  DONATION_STORE: KVNamespace;
  RATE_LIMIT: KVNamespace;
  
  // D1 Database
  DB: D1Database;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    try {
      // CORS handling
      const corsHeaders = {
        'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Max-Age': '86400',
      };

      // Handle preflight requests
      if (request.method === 'OPTIONS') {
        return new Response(null, { headers: corsHeaders });
      }

      const url = new URL(request.url);
      const path = url.pathname;

      // Health check endpoint
      if (path === '/api/health' && request.method === 'GET') {
        return new Response(JSON.stringify({ 
          status: 'healthy', 
          timestamp: new Date().toISOString(),
          environment: env.ENVIRONMENT || 'development'
        }), {
          headers: { 'Content-Type': 'application/json', ...corsHeaders }
        });
      }

      // Route: Contact form submission
      if (path === '/api/contact' && request.method === 'POST') {
        // TODO: Implement contact handler
        return new Response(JSON.stringify({ 
          message: 'Contact endpoint - coming soon' 
        }), {
          status: 501,
          headers: { 'Content-Type': 'application/json', ...corsHeaders }
        });
      }

      // Route: M-Pesa STK Push initiation
      if (path === '/api/donations/mpesa/initiate' && request.method === 'POST') {
        // TODO: Implement M-Pesa initiation
        return new Response(JSON.stringify({ 
          message: 'M-Pesa endpoint - coming soon' 
        }), {
          status: 501,
          headers: { 'Content-Type': 'application/json', ...corsHeaders }
        });
      }

      // Route: M-Pesa callback (webhook)
      if (path === '/api/donations/mpesa/callback' && request.method === 'POST') {
        // TODO: Implement M-Pesa callback
        return new Response(JSON.stringify({ 
          message: 'M-Pesa callback - coming soon' 
        }), {
          status: 501,
          headers: { 'Content-Type': 'application/json', ...corsHeaders }
        });
      }

      // Route: Check donation status
      if (path.startsWith('/api/donations/mpesa/status/') && request.method === 'GET') {
        // TODO: Implement status check
        return new Response(JSON.stringify({ 
          message: 'Status check - coming soon' 
        }), {
          status: 501,
          headers: { 'Content-Type': 'application/json', ...corsHeaders }
        });
      }

      // 404 Not Found
      return new Response(JSON.stringify({ 
        error: 'Endpoint not found',
        path: path,
        method: request.method
      }), {
        status: 404,
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      });

    } catch (error) {
      console.error('Worker error:', error);
      return new Response(JSON.stringify({ 
        error: 'Internal server error' 
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  },
};
