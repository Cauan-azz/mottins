const supabaseUrl = "https://wprkgfpmjgachteyijen.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndwcmtnZnBtamdhY2h0ZXlpamVuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExNjgyMDksImV4cCI6MjA3Njc0NDIwOX0.tQpSQ8HF0k9qy_MryHxRLTnxAMT8VHFwJO7XstEto5A";
const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

async function cauan() {
  const { data, error } = await supabase.from("usuario").select("*");
  if (error) {
    console.error(error);
  }
  document.getElementById("cauanteamo").textContent = JSON.stringify(
    data,
    null,
    2
  );
}
cauan();
