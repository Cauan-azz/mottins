// ========= CONEXÃO COM SUPABASE =========
const supabaseUrl = "https://wprkgfpmjgachteyijen.supabase.co";
    const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndwcmtnZnBtamdhY2h0ZXlpamVuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExNjgyMDksImV4cCI6MjA3Njc0NDIwOX0.tQpSQ8HF0k9qy_MryHxRLTnxAMT8VHFwJO7XstEto5A";
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

// ==========================================

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formCadastro");
  const msg = document.getElementById("mensagem");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    msg.textContent = "";
    msg.style.color = "red";

    if (!email || !senha) {
      msg.textContent = "Preencha todos os campos!";
      return;
    }

    // ===== LOGIN =====
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password: senha,
    });

    if (error) {
      msg.textContent = "Erro ao fazer login: " + error.message;
      return;
    }

    msg.style.color = "green";
    msg.textContent = "Login realizado!";

    setTimeout(() => {
      window.location.href = "index.html";
    }, 800);
  });
});
