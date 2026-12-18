import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type ReliefRequest = {
  id: string;
  type: 'need' | 'offer';
  category: 'water' | 'food' | 'medicine' | 'power_bank' | 'boat' | 'shelter';
  title: string;
  description?: string;
  lat: number;
  lng: number;
  area_name: string;
  contact_phone: string;
  source: 'web' | 'sms';
  status: 'open' | 'claimed' | 'resolved';
  claim_pin: string;
  claimed_by_phone?: string;
  created_at: string;
  resolved_at?: string;
  completion_note?: string;
};

export async function claimReliefRequest(requestId: string, volunteerPhone: string) {
  const { error } = await supabase.rpc('claim_relief_request', {
    request_id: requestId,
    volunteer_phone: volunteerPhone,
  });
  if (error) throw error;
}

export async function verifyAndResolveRequest(requestId: string, pin: string, note?: string) {
  const { data, error } = await supabase.rpc('verify_and_resolve_request', {
    request_id: requestId,
    pin: pin,
    note: note,
  });
  if (error) throw error;
  return data;
}

export async function requesterConfirmDelivery(requestId: string, requesterPhone: string, note?: string) {
  const { data, error } = await supabase.rpc('requester_confirm_delivery', {
    request_id: requestId,
    requester_phone: requesterPhone,
    note: note,
  });
  if (error) throw error;
  return data;
}
