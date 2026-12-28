import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://voycatpfracgavakboul.supabase.co';
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_4lJz4DJHSagzVKwi4GE3-w_w6Ldl6hK';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});

export async function getRemoteState() {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user) return { session: null, profile: null, circle: null, members: [], portion: null, completions: [] };

  const user = session.user;
  const profileResult = await supabase.from('profiles').upsert({ id: user.id, display_name: user.user_metadata?.display_name || user.email?.split('@')[0] || 'قارئ' }).select().maybeSingle();
  const memberResult = await supabase.from('circle_members').select('circle_id,display_name,role').eq('user_id', user.id).limit(1).maybeSingle();
  const portionResult = await supabase.from('daily_portions').select('id,portion_date,start_page,end_page,surah_label').order('portion_date', { ascending: false }).limit(1).maybeSingle();
  let circle = null;
  let members = [];
  let completions = [];
  if (memberResult.data?.circle_id) {
    const [circleResult, membersResult] = await Promise.all([
      supabase.from('circles').select('id,name,invite_code,status').eq('id', memberResult.data.circle_id).limit(1).maybeSingle(),
      supabase.from('circle_members').select('circle_id,user_id,display_name,role').eq('circle_id', memberResult.data.circle_id).limit(7)
    ]);
    circle = circleResult.data || null;
    members = membersResult.data || [];
    if (portionResult.data) {
      const completionResult = await supabase.from('completions').select('user_id,completed_at').eq('portion_id', portionResult.data.id).limit(50);
      completions = completionResult.data || [];
    }
  }
  return { session, profile: profileResult.data, circle, members, portion: portionResult.data, completions };
}

export async function signIn(email, password) {
  return supabase.auth.signInWithPassword({ email, password });
}

export async function signUp(email, password, displayName) {
  const redirectTo = `${window.location.origin}${window.location.pathname}`;
  return supabase.auth.signUp({ email, password, options: { data: { display_name: displayName }, emailRedirectTo: redirectTo } });
}

export async function signOut() { return supabase.auth.signOut(); }

export async function createCircle(name, displayName) {
  return supabase.rpc('create_circle', { circle_name: name, shown_name: displayName });
}

export async function joinCircle(code, displayName) {
  return supabase.rpc('join_circle', { code, shown_name: displayName });
}

export async function toggleCompletion(portionId, userId, completed) {
  if (completed) return supabase.from('completions').upsert({ portion_id: portionId, user_id: userId }).select().maybeSingle();
  return supabase.from('completions').delete().eq('portion_id', portionId).eq('user_id', userId);
}

export function watchAuth(callback) { return supabase.auth.onAuthStateChange(callback); }

export function watchCircle(circleId, callback) {
  if (!circleId) return { unsubscribe: async () => {} };
  return supabase.channel(`sanad-circle-${circleId}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'circle_members', filter: `circle_id=eq.${circleId}` }, callback)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'completions' }, callback)
    .subscribe();
}
