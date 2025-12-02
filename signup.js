// ========= CONEXÃO COM SUPABASE =========
const supabaseUrl = "https://wprkgfpmjgachteyijen.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndwcmtnZnBtamdhY2h0ZXlpamVuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExNjgyMDksImV4cCI6MjA3Njc0NDIwOX0.tQpSQ8HF0k9qy_MryHxRLTnxAMT8VHFwJO7XstEto5A"; 
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

// ==========================================

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formCadastro");
  const msg = document.getElementById("mensagem");

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmar = document.getElementById("confirmar").value;

    msg.textContent = "";
    msg.style.color = "red";

    if (!nome || !email || !senha || !confirmar) {
      msg.textContent = "Preencha todos os campos!";
      return;
    }

    if (senha.length < 6) {
      msg.textContent = "A senha deve ter pelo menos 6 caracteres!";
      return;
    }

    if (senha !== confirmar) {
      msg.textContent = "As senhas não coincidem!";
      return;
    }

    // ====== 1. Criar conta no SUPABASE AUTH ======
    const { data: authData, error: authError } = 
      await supabaseClient.auth.signUp({
        email: email,
        password: senha,
      });

    if (authError) {
      msg.textContent = "Erro na autenticação: " + authError.message;
      return;
    }

    const userId = authData.user.id; // <- ID REAL DO USUÁRIO

    // ====== 2. Salvar dados na tabela USUARIO ======
    const { error: tableError } = await supabaseClient
      .from("usuario")
      .insert([
        {
          nome_usuario: nome,
          email: email,
        }
      ]);

    if (tableError) {
      msg.textContent = "Erro ao salvar no banco: " + tableError.message;
      return;
    }

    msg.style.color = "green";
    msg.textContent = "Conta criada com sucesso!";

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1000);
  });
});
