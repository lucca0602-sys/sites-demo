const cfg = window.BARBEARIA;
const $ = (id) => document.getElementById(id);
const real = (v) => "R$ " + v;
const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

$("tabela").innerHTML = cfg.servicos
  .map((s) => `<li><button type="button"><b>${s.nome}</b><i></i><span>${s.min} min</span><strong>${real(s.preco)}</strong></button></li>`)
  .join("");

const ficha = (name, value, texto, checked) =>
  `<label><input type="radio" name="${name}" value="${value}" ${checked ? "checked" : ""} required><span>${texto}</span></label>`;

$("opcoes").innerHTML = cfg.servicos
  .map((s, i) => ficha("servico", i, `${s.nome}, ${real(s.preco)}`, i === 0))
  .join("");

const agora = new Date();
const minutoAgora = agora.getHours() * 60 + agora.getMinutes();
const servico = () => cfg.servicos[$("form").elements.servico.value];

// Horários de meia em meia hora em que o serviço termina antes de fechar.
function livres(data, duracao) {
  const h = cfg.horarios[data.getDay()];
  const diaMes = `${String(data.getMonth() + 1).padStart(2, "0")}-${String(data.getDate()).padStart(2, "0")}`;
  if (!h || cfg.fechado.includes(diaMes)) return [];
  const hoje = data.toDateString() === agora.toDateString();
  const out = [];
  for (let m = h[0] * 60; m + duracao <= h[1] * 60; m += 30) {
    if (!hoje || m > minutoAgora + 30) out.push(m);
  }
  return out;
}

const datas = Array.from({ length: 14 }, (_, i) => new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + i))
  .filter((d) => livres(d, 10).length)
  .slice(0, 6);
const rotulo = (d) => `${DIAS[d.getDay()]}, ${d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}`;
$("dias").innerHTML = datas.map((d, i) => ficha("dia", i, rotulo(d), i === 0)).join("");

function atualizarHoras() {
  const atual = $("form").elements.hora?.value;
  const lista = livres(datas[$("form").elements.dia.value], servico().min);
  $("horas").innerHTML = lista.length
    ? lista.map((m) => ficha("hora", hhmm(m), hhmm(m), hhmm(m) === atual)).join("")
    : "<p>Não há mais horário para este serviço neste dia. Escolha outro dia.</p>";
}

function resumo() {
  const s = servico();
  const hora = $("form").querySelector("[name=hora]:checked")?.value;
  $("resumo").textContent = `${s.nome}: ${real(s.preco)}, ${s.min} min${hora ? `, às ${hora}` : ""}`;
}

$("form").addEventListener("change", (e) => {
  if (e.target.name === "servico" || e.target.name === "dia") atualizarHoras();
  resumo();
});
atualizarHoras();
resumo();

$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const hora = $("form").querySelector("[name=hora]:checked");
  if (!hora) return;
  const s = servico();
  const texto = `Olá! Sou ${$("nome").value.trim()} e quero agendar:\n${s.nome} (${real(s.preco)})\n${rotulo(datas[$("form").elements.dia.value])} às ${hora.value}`;
  if (cfg.whatsapp) {
    window.open(`https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  } else {
    $("mensagem").textContent = texto;
    $("demo").showModal();
  }
});

$("semana").innerHTML = [1, 2, 3, 4, 5, 6, 0]
  .map((d) => {
    const h = cfg.horarios[d];
    return `<div class="${d === agora.getDay() ? "hoje" : ""}"><dt>${DIAS[d]}</dt><dd>${h ? `${h[0]}h às ${h[1]}h` : "Fechado"}</dd></div>`;
  })
  .join("");

const h = cfg.horarios[agora.getDay()];
const aberto = h && minutoAgora >= h[0] * 60 && minutoAgora < h[1] * 60;
$("status").textContent = aberto ? `Aberto agora, até as ${h[1]}h` : "Fechado agora. O agendamento funciona a qualquer hora.";

// Tocar em um preço já deixa o serviço escolhido no agendamento.
$("tabela").querySelectorAll("button").forEach((botao, i) =>
  botao.addEventListener("click", () => {
    const opcao = $("form").querySelectorAll("[name=servico]")[i];
    opcao.checked = true;
    opcao.dispatchEvent(new Event("change", { bubbles: true }));
    $("agendar").scrollIntoView();
  })
);

// Nome do cliente vindo do link (?nome=...). Sempre como texto, nunca como HTML.
const nome = (new URLSearchParams(location.search).get("nome") || "").trim().slice(0, 24);
const marca = nome || cfg.nome;
document.querySelectorAll("[data-nome]").forEach((el) => (el.textContent = marca));
$("arco-nome").textContent = marca;
if (nome) {
  if (/barbearia|barber/i.test(nome)) document.querySelectorAll(".oficio, .marca small").forEach((el) => (el.hidden = true));
  document.title = `${nome} | Proposta de site`;
  $("aviso-texto").textContent = `Proposta de site para ${nome}. Preços, horários e endereço são exemplos.`;
}
// O nome precisa caber inteiro no arco: o que passa da curva não é desenhado.
// A largura é medida num canvas, depois que a fonte carrega.
function ajustarLetreiro() {
  const ctx = document.createElement("canvas").getContext("2d");
  ctx.font = "100px Rye";
  const largura = ctx.measureText(marca).width;
  $("arco-nome").parentElement.style.fontSize = `${Math.min(150, (820 / largura) * 100)}px`;
}
document.fonts.load("100px Rye", marca).then(ajustarLetreiro, ajustarLetreiro);

// Só existe na demo: o botão some junto com o aviso no site do cliente.
$("copiar").addEventListener("click", () => $("proposta").showModal());
$("gerar").addEventListener("click", async () => {
  const cliente = $("cliente").value.trim();
  const link = location.origin + location.pathname + (cliente ? `?nome=${encodeURIComponent(cliente)}` : "");
  try {
    await navigator.clipboard.writeText(link);
    $("gerar").textContent = "Link copiado";
    setTimeout(() => ($("gerar").textContent = "Copiar link"), 2500);
  } catch {
    prompt("Copie o link:", link);
  }
});
