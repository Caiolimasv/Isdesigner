const CONFIG = {
  nome: "Isabella Flegler",
  whatsapp: "5527999822258",
  email: "isdesignerr9@gmail.com",
  instagram: "https://instagram.com/@isdesignerr_",
};

//BASE DE PROJETOS (EXIBIDO NA GALERIA)

const PROJETOS = [

    {
        id: "capixabor",
        titulo: "Capixabor",
        categoria: "identidade",
        tipo: "Rebranding",
        imagem: "Imagens/Capixabor/Logo.jpeg",
        mockups: 
        [
          "Imagens/Capixabor/Amostra1.jpeg",
          "Imagens/Capixabor/Amostra2.jpeg",
          "Imagens/Capixabor/Amostra3.jpeg",
          "Imagens/Capixabor/Amostra4.jpeg"
        ],
        texto: "Foi feito um rebranding da capixabor buscando renovar sua identidade visual, tornando-a mais moderna e atrativa, sem perder sua essência capixaba. O projeto valoriza elementos regionais, tropicais e culturais do Espírito Santo. A nova identidade utiliza tipografia arredondada, cores vibrantes e elementos gráficos que remetem ao clima tropical e ao universo dos sorvetes, fortalecendo o reconhecimento e a personalidade da marca."
    },

    {
        id: "movimento-studio-1",
        titulo: "Alicia Lessa",
        categoria: "campanha",
        tipo: "Logotipo",
        imagem: "Imagens/Alicia Lessa/Logo.jpeg",
        mockups: 
        [
          "Imagens/Alicia Lessa/Amostra1.jpeg",
          "Imagens/Alicia Lessa/Amostra2.jpeg",
          "Imagens/Alicia Lessa/Amostra3.jpeg",
          "Imagens/Alicia Lessa/Amostra4.jpeg"
        ],
        texto: "Um projeto desenvolvido para transmitir delicadeza, elegância e sofisticação. A proposta foi criar um logotipo que representasse a essência da Alicia Lessa, profissional da área de Estética e Cosmética, com elementos minimalistas, tipografia elegante e uma composição harmoniosa."
    },

    {
        id: "movimento-studio-2",
        titulo: "Aura Vitta",
        categoria: "campanha",
        tipo: "Logotipo",
        imagem: "Imagens/Aura Vitta/Logo.jpeg",
        mockups: 
        [
          "Imagens/Aura Vitta/Amostra1.jpeg",
          "Imagens/Aura Vitta/Amostra2.jpeg",
          "Imagens/Aura Vitta/Amostra3.jpeg",
          "Imagens/Aura Vitta/Amostra4.jpeg"
        ],
        texto: "Criação de logotipo para a Aura Vitta – Espaço de Vida Saudável, com uma proposta visual que transmite equilíbrio, bem-estar e conexão com a natureza. A identidade combina formas orgânicas e tons terrosos para representar saúde e vitalidade."
    }

];
const $ = (s) => document.querySelector(s);
const arte = (p, i) => p.imagem
  ? `<img src="${p.imagem}" alt="${p.titulo}" loading="lazy">`
  : `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${PROJETOS[i % PROJETOS.length]}</svg>`;

//  Dados pessoais 
document.querySelectorAll("[data-nome]").forEach(el => el.textContent = CONFIG.nome);
document.title = `${CONFIG.nome} | Design gráfico para publicidade`;
$("#ano").textContent = new Date().getFullYear();
$("#link-email").href = `mailto:${CONFIG.email}`;
$("#link-insta").href = CONFIG.instagram;
const linkZap = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
$("#zap").href = linkZap("Olá! Vi seu portfólio e quero conversar sobre um projeto.");

// ESTRUTURA DA GALERIA E MODAL (MODELO)

const galeria = $("#galeria");
const modal = $("#modal");

PROJETOS.forEach((p, i) => {

    // Criar botão do projeto
    const b = document.createElement("button");

    b.className = "peca";
    b.type = "button";

    // Identificadores
    b.dataset.categoria = p.categoria;
    b.dataset.projeto = p.id;

    // Conteúdo do projeto
    b.innerHTML = `
        <span class="arte">
            ${arte(p, i)}
        </span>

        <strong>${p.titulo}</strong>

        <small>${p.tipo}</small>
    `;

    // Abrir projeto no modal
    b.addEventListener("click", () => {

        const modalArte = $("#modal-arte");

        // Aplicar configurações individuais
        modalArte.dataset.projeto = p.id;

        // Exibir mockups do projeto
        modalArte.innerHTML = "";
        const mockups = p.mockups || [];
        if (mockups.length > 0) {
            modalArte.innerHTML = `
                <div class="galeria-mockups">
                    ${mockups.map((imagem, index) => `
                        <div class="mockup-item">
                            <img
                                src="${imagem}"
                                alt="Mockup ${index + 1} do projeto ${p.titulo}"
                                loading="lazy"
                            >
                        </div>
                    `).join("")}
                </div>
            `;
        } else {
            modalArte.innerHTML = `
                <p class="mockups-vazio">
                    Mockups disponíveis em breve.
                </p>
            `;
        }
        // Informações
        $("#modal-titulo").textContent = p.titulo;
        $("#modal-texto").textContent = p.texto;

        // Abrir modal
        modal.showModal();

    });
    // Adicionar projeto à galeria
    galeria.append(b);

});

// FECHAMENTO DO MODAL (MODELO)

// Fechar modal pelo btn fechar 
$("#modal-cta").addEventListener("click", () => {
    modal.close();
});

// Fechar modal clicando fora
modal.addEventListener("click", e => {
    if (e.target === modal) {
        modal.close();
    }
});

document.querySelectorAll("[data-filtro]").forEach(btn => btn.addEventListener("click", () => {
  const f = btn.dataset.filtro;
  document.querySelectorAll("[data-filtro]").forEach(o => o.setAttribute("aria-pressed", o === btn));
  galeria.classList.toggle("filtrada", f !== "todos");
  galeria.querySelectorAll(".peca").forEach(p => p.hidden = f !== "todos" && p.dataset.categoria !== f);
}));

//  Menu no celular 
const menuBtn = $(".menu-btn"), menu = $("#menu");
const alternarMenu = (abrir) => { menu.classList.toggle("aberto", abrir); menuBtn.setAttribute("aria-expanded", abrir); };
menuBtn.addEventListener("click", () => alternarMenu(!menu.classList.contains("aberto")));
menu.addEventListener("click", e => { if (e.target.closest("a")) alternarMenu(false); });

//  Efeito de registro no título (segue o mouse) 
if (matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
  const titulo = $(".registro");
  $(".hero").addEventListener("pointermove", e => {
    titulo.style.setProperty("--x", `${(e.clientX / innerWidth - .5) * 14}px`);
    titulo.style.setProperty("--y", `${(e.clientY / innerHeight - .5) * 10}px`);
  });
  $(".hero").addEventListener("pointerleave", () => {
    titulo.style.setProperty("--x", "0px");
    titulo.style.setProperty("--y", "0px");
  });
}

//  Orçamento automático pelo WhatsApp 
const form = $("#form-orcamento"), aviso = $("#aviso");
function lerFormulario() {
  const d = new FormData(form);
  return {
    nome: d.get("nome").trim(), empresa: d.get("empresa").trim(),
    servicos: d.getAll("servicos"), prazo: d.get("prazo"),
    verba: d.get("verba"), detalhes: d.get("detalhes").trim(),
  };
}
function montarMensagem(o) {
  return [
    `Olá, ${CONFIG.nome}! Quero um orçamento.`, "",
    `*Nome:* ${o.nome || "..."}`,
    o.empresa && `*Empresa:* ${o.empresa}`,
    `*Serviços:* ${o.servicos.join(", ") || "..."}`,
    `*Prazo:* ${o.prazo}`,
    `*Investimento:* ${o.verba}`,
    `*Projeto:* ${o.detalhes || "..."}`,
  ].filter(linha => linha === "" || linha).join("\n");
}
const atualizarPrevia = () => { $("#previa").textContent = montarMensagem(lerFormulario()); aviso.textContent = ""; };
form.addEventListener("input", atualizarPrevia);
atualizarPrevia();

form.addEventListener("submit", e => {
  e.preventDefault();
  const o = lerFormulario();
  const faltas = [
    [!o.nome, "seu nome", form.elements.nome],
    [!o.servicos.length, "pelo menos um serviço", form.querySelector("[name=servicos]")],
    [!o.detalhes, "a descrição do projeto", form.elements.detalhes],
  ].filter(f => f[0]);
  if (faltas.length) {
    aviso.textContent = `Para enviar, preencha: ${faltas.map(f => f[1]).join(", ")}.`;
    faltas[0][2].focus();
    return;
  }
  window.open(linkZap(montarMensagem(o)), "_blank", "noopener");
});
