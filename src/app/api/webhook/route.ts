export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

export async function POST(req: Request) {
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'dummy_build_key', {
    apiVersion: '2023-10-16' as any,
  });
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || 'dummy_secret';

  const body = await req.text();
  const signature = req.headers.get('stripe-signature') as string;


  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: any) {
    console.error(`Webhook Error: ${err.message}`);
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  // Handle the event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    
    // In a real application, you might get the user_id from client_reference_id
    const userId = session.client_reference_id;
    const customerId = session.customer as string;

    if (userId) {
      // Initialize Supabase Admin Client
      const supabaseAdmin = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
      );

      // Generate the new MotorSense API key
      const newKey = `ms_${crypto.randomBytes(16).toString('hex')}`;

      // Insert it securely into `user_api_access`
      const { error } = await supabaseAdmin
        .from('user_api_access')
        .insert({
          id: userId,
          api_key: newKey,
          plan_type: 'pro',
          is_active: true
        });

      if (error) {
        console.error('Error saving to Supabase:', error);
        return NextResponse.json({ error: 'Database error' }, { status: 500 });
      }

      console.log(`Successfully generated and saved key for user: ${userId}`);
    }
  }

  return NextResponse.json({ received: true });
}
