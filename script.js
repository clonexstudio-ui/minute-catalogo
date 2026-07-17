// Estado
let hubAtual = "residencial";
let grupoAtual = "todas";
let termoBusca = "";

const grade = document.getElementById("grade");
const filtrosEl = document.getElementById("filtros");
const vazioEl = document.getElementById("vazio");
const buscaEl = document.getElementById("busca");
const contagemEl = document.getElementById("contagem");

// Contagens dos hubs
const porHub = (hub) => TAREFAS.filter((t) => t.hub === hub);
document.getElementById("qtd-residencial").textContent = porHub("residencial").length;
document.getElementById("qtd-comercial").textContent = porHub("comercial").length;

// Troca de hub
document.querySelectorAll(".hub-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    hubAtual = btn.dataset.hub;
    grupoAtual = "todas";
    document.querySelectorAll(".hub-btn").forEach((b) => {
      const ativo = b === btn;
      b.classList.toggle("ativo", ativo);
      b.setAttribute("aria-selected", ativo);
    });
    document.body.dataset.hub = hubAtual;
    montarFiltros();
    render();
  });
});

buscaEl.addEventListener("input", () => {
  termoBusca = buscaEl.value.trim().toLowerCase();
  render();
});

function gruposDoHub() {
  const vistos = [];
  for (const t of porHub(hubAtual)) {
    if (!vistos.includes(t.grupo)) vistos.push(t.grupo);
  }
  return vistos;
}

function montarFiltros() {
  const tarefas = porHub(hubAtual);
  const grupos = gruposDoHub();
  filtrosEl.innerHTML = "";
  const criarChip = (rotulo, valor, qtd) => {
    const b = document.createElement("button");
    b.className = "filtro" + (grupoAtual === valor ? " ativo" : "");
    b.innerHTML = `${rotulo}<span class="qtd">${qtd}</span>`;
    b.addEventListener("click", () => {
      grupoAtual = valor;
      montarFiltros();
      render();
    });
    filtrosEl.appendChild(b);
  };
  criarChip("Todas", "todas", tarefas.length);
  for (const g of grupos) {
    criarChip(g, g, tarefas.filter((t) => t.grupo === g).length);
  }
}

function cardHTML(t) {
  return `
    <article class="card">
      <div class="card-img">
        <div class="placeholder">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="2"/>
            <circle cx="9" cy="10" r="2"/>
            <path d="M3 17l5-5 4 4 3-3 6 6"/>
          </svg>
          <span>Imagem em breve</span>
          <code>images/${t.id}.jpg</code>
        </div>
        <img src="images/${t.id}.jpg" alt="${t.nome}" loading="lazy"
             onerror="this.remove()" onload="this.previousElementSibling?.remove()">
      </div>
      <div class="card-corpo">
        <span class="card-grupo">${t.grupo}</span>
        <h2 class="card-nome">${t.nome}</h2>
        <p class="card-desc">${t.desc}</p>
      </div>
    </article>`;
}

function render() {
  let lista = porHub(hubAtual);
  if (grupoAtual !== "todas") lista = lista.filter((t) => t.grupo === grupoAtual);
  if (termoBusca) {
    lista = lista.filter(
      (t) =>
        t.nome.toLowerCase().includes(termoBusca) ||
        t.desc.toLowerCase().includes(termoBusca)
    );
  }
  grade.innerHTML = lista.map(cardHTML).join("");
  vazioEl.hidden = lista.length > 0;
  contagemEl.textContent = `${lista.length} de ${porHub(hubAtual).length} tarefas`;
}

document.body.dataset.hub = hubAtual;
montarFiltros();
render();
