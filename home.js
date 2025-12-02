// ==========================================
// ========== CONEXÃO COM SUPABASE ==========
// ==========================================

const supabaseUrl = "https://wprkgfpmjgachteyijen.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndwcmtnZnBtamdhY2h0ZXlpamVuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExNjgyMDksImV4cCI6MjA3Njc0NDIwOX0.tQpSQ8HF0k9qy_MryHxRLTnxAMT8VHFwJO7XstEto5A";

const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

// ==========================================
// ========== IMAGENS LOCAIS FIXAS ==========
// ==========================================

const imagensLocal = {
  "Zagonel Torneira Eletrônica Prima Touch": "img/torneira zagonel.png",
  "Lustre Luminaria Pendente": "img/lustre.png",
  "Lorenzetti Acqua Ultra\n\n": "img/chuveiro.png",
  "Caixa Padrão": "img/CaixaPadraoCN1.jpg",
  "Led Tubular": "img/LedTubular.png",
};

// ==========================================
// ========== ESTADOS GLOBAIS ===============
// ==========================================

let favoritosUsuario = []; // ← **sempre array de NUMBER (id_item)**
let listaProdutosEl;
let listaFavoritosEl;
let campoBusca;
let btnBuscar;

// ==========================================
// ========== CARREGAR PRODUTOS =============
// ==========================================

async function carregarProdutos() {
  try {
    const { data, error } = await supabaseClient.from("item").select("*");
    if (error) throw error;
    renderizarProdutos(data || []);
  } catch (err) {
    console.error("Erro ao carregar produtos:", err);
  }
}

// ==========================================
// ========== RENDERIZAR PRODUTOS ===========
// ==========================================

function renderizarProdutos(produtos) {
  listaProdutosEl.innerHTML = "";

  produtos.forEach((item) => {
    const imgSrc = imagensLocal[item.nome] || "img/default.png";

    const card = `
      <div class="produto-horizontal">
        <img src="${imgSrc}" class="img-produto-horizontal">

        <div class="info-produto">
          <h2>${item.nome}</h2>
          <p class="descricao">${item.descricao || ""}</p>
          <p class="preco">R$${Number(item.preco).toFixed(2)}</p>

          <div class="product_info">
            <a href="https://wa.me/554599940340?text=${encodeURIComponent(
              `Olá, tenho interesse no produto: ${item.nome} - ${item.descricao}`
            )}" target="_blank" class="link-vendedor">
              Consultar com vendedor
            </a>

            <button class="favorite_button" data-id="${item.id}">
              <i class="fa-solid fa-lightbulb"></i>
            </button>
          </div>
        </div>
      </div>
    `;

    listaProdutosEl.insertAdjacentHTML("beforeend", card);
  });

  ativarClicksFavorito();
  atualizarIconesFavoritos();
}

// ==========================================
// ========== BUSCA =========================
// ==========================================

async function buscar() {
  const termo = campoBusca.value.toLowerCase();

  const { data } = await supabaseClient.from("item").select("*");

  const filtrados = data.filter((p) =>
    p.nome.toLowerCase().includes(termo)
  );

  renderizarProdutos(filtrados);
}

// ==========================================
// ========== FAVORITOS =====================
// ==========================================

// pega id_usuario como STRING (UUID)
async function getUsuarioLogado() {
  const { data } = await supabaseClient.auth.getUser();
  return data?.user?.id || null; // string
}

// pega favoritos como NUMBER
async function carregarFavoritos(id_usuario) {
  const { data, error } = await supabaseClient
    .from("fav")
    .select("id_item")
    .eq("id_usuario", id_usuario);

  if (error) {
    console.error("Erro ao carregar favoritos:", error);
    return;
  }

  favoritosUsuario = data.map(f => Number(f.id_item)); // NUMBER ✔
}

// Marca ícones
function atualizarIconesFavoritos() {
  document.querySelectorAll(".favorite_button").forEach((btn) => {
    const idItem = Number(btn.dataset.id); // NUMBER

    if (favoritosUsuario.includes(idItem)) {
      btn.classList.add("favorito");
    } else {
      btn.classList.remove("favorito");
    }
  });
}

// FAVORITAR
async function favoritar(id_item, id_usuario) {
  await supabaseClient.from("fav").insert([
    {
      id_item: Number(id_item), // NUMBER
      id_usuario: id_usuario, // STRING
      data_adicionado: new Date().toISOString(),
    },
  ]);

  favoritosUsuario.push(Number(id_item));
}

// DESFAVORITAR
async function desfavoritar(id_item, id_usuario) {
  await supabaseClient
    .from("fav")
    .delete()
    .eq("id_item", Number(id_item))
    .eq("id_usuario", id_usuario);

  favoritosUsuario = favoritosUsuario.filter((i) => i !== Number(id_item));
}

// event listeners
function ativarClicksFavorito() {
  document.querySelectorAll(".favorite_button").forEach((btn) => {
    btn.onclick = async () => {
      const id_item = Number(btn.dataset.id);
      const id_usuario = await getUsuarioLogado();
      if (!id_usuario) return alert("Faça login.");

      if (favoritosUsuario.includes(id_item)) {
        await desfavoritar(id_item, id_usuario);
      } else {
        await favoritar(id_item, id_usuario);
      }

      atualizarIconesFavoritos();
      renderizarFavoritosNaTela();
    };
  });
}

// ==========================================
// ========== RENDER FAVORITOS ==============
// ==========================================

async function renderizarFavoritosNaTela() {
  listaFavoritosEl.innerHTML = "";

  if (!favoritosUsuario.length) {
    listaFavoritosEl.innerHTML = "<p>Nenhum favorito ainda.</p>";
    return;
  }

  const { data } = await supabaseClient.from("item").select("*");

  const itensFav = data.filter(p =>
    favoritosUsuario.includes(Number(p.id))
  );

  itensFav.forEach((item) => {
    const imgSrc = imagensLocal[item.nome] || "img/default.png";

    const card = `
      <div class="produto-horizontal">
        <img src="${imgSrc}" class="img-produto-horizontal">
        <div class="info-produto">
          <h2>${item.nome}</h2>
          <p class="descricao">${item.descricao}</p>
          
          <div class="product_info">
            <div class=preco_container">
              <p class="preco">R$${Number(item.preco).toFixed(2)}</p>
            </div>

            <button class="favorite_button favorito" data-id="${item.id}">
              <i class="fa-solid fa-lightbulb"></i>
            </button>
          </div>
        </div>
      </div>
    `;

    listaFavoritosEl.insertAdjacentHTML("beforeend", card);
  });

  ativarClicksFavorito();
}

// ==========================================
// ========== INICIALIZAÇÃO =================
// ==========================================

document.addEventListener("DOMContentLoaded", async () => {
  listaProdutosEl = document.getElementById("lista-produtos");
  listaFavoritosEl = document.getElementById("lista-favoritos");
  campoBusca = document.getElementById("campoBusca");
  btnBuscar = document.getElementById("btnBuscar");

  if (campoBusca) campoBusca.addEventListener("input", buscar);
  if (btnBuscar) btnBuscar.addEventListener("click", buscar);

  await carregarProdutos();

  const id_usuario = await getUsuarioLogado();
  if (id_usuario) {
    await carregarFavoritos(id_usuario);
    renderizarFavoritosNaTela();
    atualizarIconesFavoritos();
  }
});
