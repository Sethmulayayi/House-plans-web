// Public browser configuration only. Never place a Supabase service-role key here.
window.edpSupabaseConfig = {
  url: "",
  anonKey: "",
};

window.edpSupabase = null;

if (
  window.edpSupabaseConfig.url
  && window.edpSupabaseConfig.anonKey
  && window.supabase
) {
  window.edpSupabase = window.supabase.createClient(
    window.edpSupabaseConfig.url,
    window.edpSupabaseConfig.anonKey,
  );
}
