"use strict";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const palco = $("#palco");
const cenas = $$(".cena");
let atual = 0, ocupado = false, comSom = false;

/* ---------- tela ---------- */
function ajustar() {
  const k = Math.min(innerWidth / 1600, innerHeight / 900);
  palco.style.transform = `translate(-50%,-50%) scale(${k})`;
}
addEventListener("resize", ajustar);
ajustar();

/* ---------- ícones ---------- */
const ICONES = {
  estrutura: '<path d="M9 3h6v4H9zM2 17h6v4H2zM9 17h6v4H9zM16 17h6v4h-6zM12 7v10M5 17v-5h14v5"/>',
  transporte: '<path d="M2 6h12v10H2zM14 10h4l4 3v3h-8M6 16a2 2 0 1 0 .1 0M18 16a2 2 0 1 0 .1 0"/>',
  combustiveis: '<path d="M4 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17M3 21h12M6 7h6M14 12h2a2 2 0 0 1 2 2v3a1.5 1.5 0 0 0 3 0V9l-3-3"/>',
  manutencao: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8 6.2 21l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-3-.8-.8-3z"/>',
  garantias: '<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5"/>',
  despesas: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
};
const MENU = [
  ["estrutura", "Estrutura", "Quem somos e como nos organizamos"],
  ["transporte", "Transporte", "Pessoas, guinchos e autoescola"],
  ["combustiveis", "Combustíveis", "R$ 222 milhões em 2025"],
  ["manutencao", "Manutenção", "Oficina, grafismo e sinalizadores"],
  ["garantias", "Garantias", "1.800 acionamentos"],
  ["despesas", "Despesas", "Onde o recurso é aplicado"]
];
$("#instrumentos").innerHTML = MENU.map((m, i) =>
  `<button class="inst anim" style="--d:${0.15 + i * 0.09}" data-ir="${m[0]}">
     <span class="relogio"><svg viewBox="0 0 24 24">${ICONES[m[0]]}</svg></span>
     <span><strong>${m[1]}</strong><em>${m[2]}</em></span>
   </button>`).join("");

/* ---------- conta-giros da abertura ---------- */
(() => {
  let h = '<circle cx="200" cy="200" r="185" fill="#0b0e13" stroke="#3a4355" stroke-width="6"/>';
  for (let i = 0; i <= 40; i++) {
    const a = (135 + i * 6.75) * Math.PI / 180, r = i % 5 ? 164 : 152;
    h += `<line x1="${200 + Math.cos(a) * r}" y1="${200 + Math.sin(a) * r}" x2="${200 + Math.cos(a) * 176}" y2="${200 + Math.sin(a) * 176}" stroke="${i > 32 ? "#c8101a" : "#9aa4b2"}" stroke-width="${i % 5 ? 2 : 4}"/>`;
  }
  h += '<g id="agulha"><path d="M200 196L360 200 200 204z" fill="#d9a930"/></g>';
  $("#contaGiros").innerHTML = h;
  $("#agulha").style.cssText = "transform-origin:200px 200px;transform:rotate(135deg);transition:transform .45s cubic-bezier(.3,1.3,.4,1)";
})();
function acelerar() {
  [[0, 390], [380, 215], [620, 405], [1000, 190]].forEach(([t, g]) =>
    setTimeout(() => $("#agulha").style.transform = `rotate(${g}deg)`, t));
}

/* ---------- som do motor (gerado, sem arquivo) ---------- */
function ronco() {
  if (!comSom) return;
  const ctx = new AudioContext(), t = ctx.currentTime;
  const filtro = ctx.createBiquadFilter(), vol = ctx.createGain();
  filtro.type = "lowpass"; filtro.frequency.value = 420;
  vol.gain.setValueAtTime(0.0001, t);
  vol.gain.exponentialRampToValueAtTime(0.22, t + 0.15);
  vol.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
  filtro.connect(vol).connect(ctx.destination);
  [1, 0.5, 1.52].forEach(m => {
    const o = ctx.createOscillator(); o.type = "sawtooth";
    [[0, 38], [0.3, 130], [0.6, 70], [0.9, 155], [2.2, 48]].forEach(([s, f], i) =>
      i ? o.frequency.linearRampToValueAtTime(f * m, t + s) : o.frequency.setValueAtTime(f * m, t));
    o.connect(filtro); o.start(t); o.stop(t + 2.25);
  });
  setTimeout(() => ctx.close(), 2600);
}
function darPartida() {
  const p = $("#partida");
  if (p.classList.contains("ligado")) return;
  acelerar(); ronco();
  p.classList.add("tremendo", "ligado");
}

/* ---------- organograma ---------- */
(() => {
  const nos = [], fios = [];
  const W = 180, xs = [...Array(8)].map((_, i) => 40 + i * (W + 8) + (i >= 5 ? 24 : 0));
  const cx = xs.map(x => x + W / 2), daf = cx[2], dmt = cx[6], topo = (daf + dmt) / 2;
  const no = (nivel, grupo, x, y, w, h, texto, d, extra = "") => nos.push(
    `<div class="no n${nivel} ${extra}" data-g="${grupo}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;--d:${d}">${texto}</div>`);
  const fio = (d, atraso) => fios.push(`<path d="${d}" pathLength="1" style="--d:${atraso}"/>`);

  no(0, "topo", topo - 280, 118, 560, 62, "CENTRO DE MOTOMECANIZAÇÃO", 0.1);
  fio(`M${topo} 180V216`, 0.4); fio(`M${topo} 198H${daf}V216`, 0.5); fio(`M${topo} 198H${dmt}V216`, 0.5);
  no(1, "daf", daf - 210, 216, 420, 58, "Divisão de Administração e Finanças", 0.7);
  no(1, "ag", topo - 105, 216, 210, 58, "Agência de Apoio", 0.7);
  no(1, "dmt", dmt - 210, 216, 420, 58, "Divisão de Manutenção e Transporte", 0.7);
  fio(`M${daf} 274V296H${cx[0]}V318`, 0.95); fio(`M${daf} 296H${cx[4]}V318`, 0.95);
  [1, 2, 3].forEach(i => fio(`M${cx[i]} 296V318`, 1.1));
  fio(`M${dmt} 274V296H${cx[5]}V318`, 0.95); fio(`M${dmt} 296H${cx[7]}V318`, 0.95); fio(`M${cx[6]} 296V318`, 1.1);

  const secoes = ["Seção de Finanças", "Seção de Administração", "Seção de Administração de Frota",
    "Seção de Materiais e Combustíveis", "Seção de Desenvolv. e Pesquisa de Frota",
    "Seção de Apoio ao Transporte", "Seção de Manutenção de Frota", "Seção de Execução Contratual"];
  secoes.forEach((t, i) => no(2, i < 5 ? "daf" : "dmt", xs[i], 318, W, 82, t, 1.2 + i * 0.07, i === 4 ? "destaque" : ""));

  const setores = (c, lista) => {
    let y = 420; const tronco = xs[c] + 8;
    lista.forEach(([t, h, extra], k) => {
      const d = 1.9 + c * 0.05 + k * 0.14;
      no(3, c < 5 ? "daf" : "dmt", xs[c] + 18, y, W - 18, h, t, d, extra || "");
      fio(`M${tronco} 400V${y + h / 2}H${xs[c] + 18}`, d - 0.25);
      y += h + 16;
    });
    return y;
  };
  setores(0, [["Setor SIAFÍSICO e Despesa, Orçamento e Custo", 88], ["Setor de Licitação e Contratos", 70]]);
  const y = setores(1, [["Setor de Pessoal, Comunicação Social, Secretaria, Polícia Judiciária Militar e Disciplina", 160]]);
  fio(`M${xs[1] + 99} 580V${y + 6}`, 2.3);
  no(3, "daf", xs[1] + 18, y + 6, W - 18, 56, "Guarda do Quartel", 2.45);
  setores(2, [["Setor de Documentação, Licença, Controle, Remanejamento e Descarga", 134]]);
  setores(3, [["Setor de Combustível e Telemática", 72], ["Setor de Logística e Conservação Predial", 90]]);
  setores(6, [["Setor Técnico", 56], ["Setor de Serviços Rápidos e Almoxarifado", 90], ["Setor de Garantias", 62, "novo"]]);
  setores(7, [["Setor de Execução Contratual", 72], ["Setor de Aquisição de Frota", 72, "novo"]]);

  const org = $("#organograma");
  org.innerHTML = nos.join("");
  $("#ligacoes").innerHTML = fios.join("");
  // passar o mouse numa Divisão destaca só o ramo dela
  $$(".no.n1", org).forEach(div => {
    div.addEventListener("mouseenter", () => {
      $$(".no", org).forEach(n => n.classList.toggle("aceso", n.dataset.g === div.dataset.g || n.dataset.g === "topo"));
      org.classList.add("foco");
    });
    div.addEventListener("mouseleave", () => org.classList.remove("foco"));
  });
})();

/* ---------- mostradores ---------- */
const MANUT = [["Manutenções", 1149], ["OS do Almoxarifado", 911], ["Serviços de grafismo", 860],
  ["Sinalizadores", 267], ["Parecer Técnico e TAD", 122], ["Borracharia", 94]];
$("#mostradores").innerHTML = MANUT.map(([nome, v], i) => {
  let marcas = "";
  for (let k = 0; k <= 12; k++) {
    const a = Math.PI * (1 + k / 12);
    marcas += `<line x1="${120 + Math.cos(a) * 72}" y1="${120 + Math.sin(a) * 72}" x2="${120 + Math.cos(a) * 82}" y2="${120 + Math.sin(a) * 82}"/>`;
  }
  return `<div class="mostrador anim" style="--d:${0.1 + i * 0.1}" data-v="${v}">
    <svg viewBox="0 0 240 132">
      <path class="fundo" d="M20 120A100 100 0 0 1 220 120"/>
      <path class="valor" pathLength="100" d="M20 120A100 100 0 0 1 220 120"/>
      <g class="marcas">${marcas}</g>
      <g class="ponteiro"><path d="M117 120L120 34 123 120z" fill="#d9a930"/></g>
      <circle cx="120" cy="120" r="9" fill="#d9a930"/>
    </svg>
    <b data-n="${v}">0</b><span>${nome}</span></div>`;
}).join("");
function ponteiros(ligar) {
  $$(".mostrador").forEach((m, i) => {
    const f = ligar ? +m.dataset.v / 1200 : 0;
    const aplicar = () => {
      $(".valor", m).style.strokeDasharray = `${f * 100} 100`;
      $(".ponteiro", m).style.transform = `rotate(${-90 + f * 180}deg)`;
    };
    ligar ? setTimeout(aplicar, 350 + i * 110) : aplicar();
  });
}

/* ---------- barras de combustíveis ---------- */
const ITENS = [ // nome, valor R$, média quinzenal R$, quantidade, grupo
  ["Gasolina comum", 84891879.40, 3537162, 13999965, "litros"],
  ["Etanol comum", 65865266.65, 2744386, 16294901, "litros"],
  ["Diesel S-10", 57265943.24, 2386081, 9268968, "litros"],
  ["Óleo de motor", 10571365.24, 440474, 182398, "itens"],
  ["Filtro de óleo", 1358226.04, 56593, 31213, "itens"],
  ["Filtro de combustível", 725527.69, 30230, 6089, "itens"],
  ["Diesel comum", 704344.55, 29348, 115555, "litros"],
  ["Filtro de ar", 616776.93, 25699, 7812, "itens"],
  ["ARLA-32", 191280.08, 7970, 48954, "litros"],
  ["Fluido de freio", 33424.97, 1393, 888, "itens"]
];
const inteiro = n => Math.round(n).toLocaleString("pt-BR");
const reais = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
let visao = "valor";
$("#barras").innerHTML = ITENS.map(i =>
  `<div class="barra" title="Média quinzenal: ${reais(i[2])}"><span>${i[0]}</span><div class="trilha"><i></i></div><b></b></div>`).join("");
function barras(zerar) {
  const col = visao === "valor" ? 1 : 3;
  const lista = ITENS.filter(i => visao === "valor" || i[4] === visao).sort((a, b) => b[col] - a[col]);
  const maior = lista[0][col];
  $$(".barra").forEach((el, k) => {
    const item = ITENS[k], pos = lista.indexOf(item);
    el.style.opacity = pos < 0 ? 0 : 1;
    el.style.pointerEvents = pos < 0 ? "none" : "auto";
    if (pos < 0) return;
    el.style.top = pos * (visao === "valor" ? 52 : 74) + "px";
    $("i", el).style.width = zerar ? "0" : Math.max(0.4, item[col] / maior * 100) + "%";
    $("b", el).textContent = col === 1 ? reais(item[1]) : inteiro(item[3]);
  });
}
$$(".abas button").forEach(b => b.addEventListener("click", () => {
  visao = b.dataset.visao;
  $$(".abas button").forEach(o => o.classList.toggle("on", o === b));
  barras(false);
}));

/* ---------- contadores ---------- */
function contar(cena) {
  $$("[data-n]", cena).forEach(el => {
    const alvo = +el.dataset.n, f = el.dataset.f, ini = performance.now(), dur = 1700;
    const escrever = v => el.textContent =
      f === "brl" ? reais(v) : f === "mi" ? "R$ " + v.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " mi" : inteiro(v);
    const passo = agora => {
      if (!cena.classList.contains("ativa")) return;
      const p = Math.min(1, Math.max(0, (agora - ini - 250) / dur));
      escrever(alvo * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(passo);
    };
    escrever(0);
    requestAnimationFrame(passo);
    setTimeout(() => cena.classList.contains("ativa") && escrever(alvo), dur + 400); // garante o número final
  });
}

/* ---------- navegação ---------- */
$("#paradas").innerHTML = cenas.slice(1).map((c, i) =>
  `<button style="left:${i / (cenas.length - 2) * 100}%" data-ir="${c.id}" title="${c.dataset.nome}" aria-label="${c.dataset.nome}"></button>`).join("");

function ativar(n) {
  cenas[atual].classList.remove("ativa");
  if (cenas[atual].id === "partida") cenas[atual].classList.remove("ligado", "tremendo");
  atual = n;
  const c = cenas[n];
  void c.offsetWidth; // reinicia as animações
  c.classList.add("ativa");
  document.body.classList.toggle("na-partida", c.id === "partida");
  if (c.id === "partida") $("#agulha").style.transform = "rotate(135deg)";
  contar(c);
  ponteiros(false);
  if (c.id === "manutencao") ponteiros(true);
  if (c.id === "combustiveis") { barras(true); setTimeout(() => barras(false), 300); }
  $("#viatura").style.left = (Math.max(0, n - 1) / (cenas.length - 2) * 100) + "%";
  $$("#paradas button").forEach((b, i) => b.classList.toggle("on", i === n - 1));
}
function ir(n) {
  n = Math.max(0, Math.min(cenas.length - 1, n));
  if (n === atual || ocupado) return;
  ocupado = true;
  const porta = $("#porta");
  $(".nome span", porta).textContent = cenas[n].dataset.nome;
  porta.classList.add("fechada");
  $("#viatura").classList.add("andando");
  setTimeout(() => {
    ativar(n);
    setTimeout(() => {
      porta.classList.remove("fechada");
      setTimeout(() => { ocupado = false; $("#viatura").classList.remove("andando"); }, 470);
    }, 420);
  }, 470);
}
const irPara = id => ir(cenas.findIndex(c => c.id === id));
function avancar() {
  if (cenas[atual].id === "partida" && !cenas[atual].classList.contains("ligado")) return darPartida();
  ir(atual + 1);
}
function telaCheia() {
  document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
}

$("#btnPartida").addEventListener("click", darPartida);
document.addEventListener("click", e => {
  const alvo = e.target.closest("[data-ir]");
  if (alvo) irPara(alvo.dataset.ir);
});
$("#avancar").addEventListener("click", avancar);
$("#voltar").addEventListener("click", () => ir(atual - 1));
$("#menu").addEventListener("click", () => irPara("painel"));
$("#cheia").addEventListener("click", telaCheia);
$("#som").addEventListener("click", () => { comSom = !comSom; $("#som").textContent = "Som: " + (comSom ? "sim" : "não"); });

addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key;
  if (k === "b" || k === "B" || k === ".") return void $("#apagado").classList.toggle("on");
  if (["ArrowRight", "PageDown", " ", "Enter"].includes(k)) {
    if ((k === " " || k === "Enter") && e.target.closest("button")) return;
    e.preventDefault(); avancar();
  } else if (["ArrowLeft", "PageUp", "Backspace"].includes(k)) { e.preventDefault(); ir(atual - 1); }
  else if (k === "Home") ir(0);
  else if (k === "m" || k === "M") irPara("painel");
  else if (k === "f" || k === "F") telaCheia();
  else if (k === "s" || k === "S") $("#som").click();
});

/* abre direto numa parte pelo endereço: index.html#garantias */
const inicial = Math.max(0, cenas.findIndex(c => c.id === location.hash.slice(1)));
ativar(inicial);
