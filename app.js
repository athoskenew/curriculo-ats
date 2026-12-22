(function () {
'use strict';
const STORAGE_KEY = "curriculo_ats_v1";
const PRESETS = {
  primeiro: {
    name: "Lucas Ferreira Santos",
    role: "Jovem Aprendiz / Auxiliar Administrativo",
    city: "Belo Horizonte, MG",
    phone: "(31) 98888-1234",
    email: "lucas.santos@email.com",
    link: "linkedin.com/in/lucassantos",
    summary: "Estudante dedicado com facilidade em informática, atendimento ao público e organização de rotinas. Busco minha primeira oportunidade formal para contribuir com agilidade no controle de planilhas, suporte à equipe e aprendizado contínuo.",
    exps: [
      {
        role: "Voluntário de Apoio Administrativo e Eventos",
        company: "Projeto Comunitário Bairro Novo",
        period: "Mar/2025 – Atual",
        bullets: "Organizei planilhas de presença e cadastro de 120 participantes em Excel.\nAtendi visitantes e esclareci dúvidas presenciais e via WhatsApp.\nApoiei a logística de 6 eventos locais reduzindo filas na recepção em 30%."
      }
    ],
    edus: [
      { course: "Ensino Médio Completo", school: "E.E. João Pinheiro", period: "Concluído em 2025" },
      { course: "Curso Livre: Excel e Rotinas Administrativas (40h)", school: "Fundação Bradesco", period: "2026" }
    ],
    skills: "Excel Intermediário, Pacote Office, Google Planilhas, Atendimento ao Cliente, Organização de Documentos, Comunicação Clara, Digitação Ágil"
  },
  admin: {
    name: "Mariana Oliveira Costa",
    role: "Assistente Administrativo Financeiro",
    city: "São Paulo, SP",
    phone: "(11) 97777-4321",
    email: "mariana.costa@email.com",
    link: "linkedin.com/in/marianaocosta",
    summary: "Profissional com 3 anos de experiência em rotinas administrativas, contas a pagar e receber, emissão de notas fiscais e controle de planilhas. Foco em organização, cumprimento de prazos e redução de retrabalho.",
    exps: [
      {
        role: "Assistente Administrativo",
        company: "Distribuidora Paulista Ltda.",
        period: "Fev/2024 – Atual",
        bullets: "Conciliei contas a pagar e receber de mais de 180 fornecedores mensais com 99% de pontualidade.\nPadronizei planilhas de controle de estoque em Excel, reduzindo o tempo de fechamento semanal em 35%.\nEmiti notas fiscais eletrônicas (NF-e) e atendi clientes corporativos por e-mail e telefone."
      },
      {
        role: "Auxiliar de Escritório",
        company: "Clínica Vida Plena",
        period: "Jan/2023 – Jan/2024",
        bullets: "Organizei prontuários digitais e agendas de 8 profissionais de saúde.\nReduzi faltas em consultas em 20% com confirmações estruturadas via WhatsApp."
      }
    ],
    edus: [
      { course: "Tecnólogo em Gestão Financeira", school: "Fatec São Paulo", period: "2022 – 2024" }
    ],
    skills: "Excel Avançado (PROCV, Tabela Dinâmica), Contas a Pagar e Receber, Emissão de NF-e, Conciliação Bancária, ERP Totvs/Bling, Atendimento B2B, Organização de Processos"
  },
  tech: {
    name: "Rafael Almeida Nogueira",
    role: "Desenvolvedor Full Stack Júnior (Node.js / TypeScript)",
    city: "Curitiba, PR (Remoto)",
    phone: "(41) 99111-2233",
    email: "rafael.nogueira@email.com",
    link: "github.com/rafaelnogueira | linkedin.com/in/rafaelnogueira",
    summary: "Desenvolvedor Full Stack com 2 anos de prática em aplicações web com TypeScript, React, Node.js e PostgreSQL. Experiência na criação de APIs REST, otimização de performance mobile e entrega contínua com Git e Docker.",
    exps: [
      {
        role: "Desenvolvedor Web Júnior",
        company: "InovaTech Soluções Digitais",
        period: "Abr/2024 – Atual",
        bullets: "Desenvolvi 12 endpoints REST em Node.js e PostgreSQL com testes automatizados e redução de 40% na latência média.\nRefatorei telas responsivas em React e TypeScript elevando a nota de performance mobile de 62 para 94.\nImplementei rotinas de CI no GitHub Actions diminuindo falhas em deploy de produção."
      }
    ],
    edus: [
      { course: "Análise e Desenvolvimento de Sistemas", school: "UTFPR", period: "2022 – 2025" }
    ],
    skills: "TypeScript, JavaScript, Node.js, React, PostgreSQL, SQL, Git, Docker, APIs REST, Testes Automatizados, Linux, Inglês Técnico"
  },
  vendas: {
    name: "Camila Ribeiro Mendes",
    role: "Consultora Comercial / SDR",
    city: "Rio de Janeiro, RJ",
    phone: "(21) 98222-3344",
    email: "camila.mendes@email.com",
    link: "linkedin.com/in/camilamendes",
    summary: "Profissional comercial orientada a metas com experiência em prospecção ativa, qualificação de leads em CRM e negociação consultiva. Histórico consistente acima de 110% da meta trimestral.",
    exps: [
      {
        role: "Consultora de Vendas Internas",
        company: "Conecta Serviços Empresariais",
        period: "Jun/2023 – Atual",
        bullets: "Superou a meta de vendas em 9 dos últimos 12 meses, atingindo média de 118% do objetivo.\nQualifiquei 60+ leads por semana via Pipedrive CRM e WhatsApp Business.\nAumentei a taxa de conversão de propostas em 22% com follow-up estruturado em 3 etapas."
      }
    ],
    edus: [
      { course: "Bacharelado em Administração", school: "UERJ", period: "2020 – 2024" }
    ],
    skills: "Prospecção Ativa, Vendas Consultivas, CRM (Pipedrive, RD Station), Negociação, Follow-up, WhatsApp Business, Gestão de Funil de Vendas, Excel"
  }
};

let state = loadState();
function loadState() {
  try { const raw = localStorage.getItem(STORAGE_KEY); if (raw) return JSON.parse(raw); } catch (e) {}
  return JSON.parse(JSON.stringify(PRESETS.admin));
}
function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {} }
function esc(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const showToast = msg => Kit.toast(msg);

let clearArmed = false;
function openModal(id) {
  clearArmed = false;
  document.getElementById("btnClear").textContent = "Limpar todos os campos";
  document.getElementById(id).show();
}
function closeAllModals() { document.querySelectorAll("ct-dialog[open]").forEach(m => m.close()); }

function syncInputsFromState() {
  [["fName","name"],["fRole","role"],["fCity","city"],["fPhone","phone"],["fEmail","email"],["fLink","link"],["fSummary","summary"],["fSkills","skills"]]
    .forEach(([id, k]) => { document.getElementById(id).value = state[k] || ""; });
  renderExpInputs(); renderEduInputs(); renderPreviewAndScore();
}

function renderExpInputs() {
  const box = document.getElementById("expList");
  box.innerHTML = "";
  (state.exps || []).forEach((item, idx) => {
    const div = document.createElement("div");
    div.className = "item-box";
    div.innerHTML = `
      <div class="line-head"><span class="group-title">Experiência ${idx + 1}</span><ct-button icon-only size="sm" icon="trash" data-del-exp="${idx}" label="Remover experiência ${idx + 1}"></ct-button></div>
      <div class="stack">
        <div class="row2">
          <ct-field label="Cargo" data-exp="${idx}" data-k="role" value="${esc(item.role)}" placeholder="Assistente Administrativo"></ct-field>
          <ct-field label="Empresa" data-exp="${idx}" data-k="company" value="${esc(item.company)}" placeholder="Empresa Ltda."></ct-field>
        </div>
        <ct-field label="Período" data-exp="${idx}" data-k="period" value="${esc(item.period)}" placeholder="Jan/2024 – Atual"></ct-field>
        <ct-field label="Atividades e resultados" help="Uma por linha. Comece com verbo de ação e inclua números." multiline plain rows="5" data-exp="${idx}" data-k="bullets"></ct-field>
      </div>`;
    div.querySelector('[data-k="bullets"]').setAttribute("value", item.bullets || "");
    box.appendChild(div);
  });
}

function renderEduInputs() {
  const box = document.getElementById("eduList");
  box.innerHTML = "";
  (state.edus || []).forEach((item, idx) => {
    const div = document.createElement("div");
    div.className = "item-box";
    div.innerHTML = `
      <div class="line-head"><span class="group-title">Formação ${idx + 1}</span><ct-button icon-only size="sm" icon="trash" data-del-edu="${idx}" label="Remover formação ${idx + 1}"></ct-button></div>
      <div class="stack">
        <div class="row2">
          <ct-field label="Curso ou grau" data-edu="${idx}" data-k="course" value="${esc(item.course)}" placeholder="Administração"></ct-field>
          <ct-field label="Instituição" data-edu="${idx}" data-k="school" value="${esc(item.school)}" placeholder="Universidade ou Senai"></ct-field>
        </div>
        <ct-field label="Período ou conclusão" data-edu="${idx}" data-k="period" value="${esc(item.period)}" placeholder="Concluído em 2025"></ct-field>
      </div>`;
    box.appendChild(div);
  });
}

function computeATS() {
  const allBullets = (state.exps || []).map(e => e.bullets || "").join("\n");
  const skillsArr = (state.skills || "").split(",").map(s => s.trim()).filter(Boolean);
  const checks = [
    { ok: Boolean(state.name && state.email && state.phone && state.city), pts: 20, label: "Contato completo (nome, cidade, fone, e-mail)" },
    { ok: (state.summary || "").trim().length >= 70, pts: 15, label: "Resumo profissional objetivo (70+ caracteres)" },
    { ok: (state.exps || []).some(e => e.role && e.company), pts: 20, label: "Experiência ou projeto com cargo e empresa" },
    { ok: /(reduz|aument|organiz|desenvolv|gerenc|lider|atend|padroniz|implement|criei|otimiz|concili|super|qualifiq|emiti|coord|apoi|entreg)/i.test(allBullets + " " + (state.summary || "")), pts: 15, label: "Verbos de ação nas conquistas" },
    { ok: /\d+/.test(allBullets), pts: 15, label: "Resultados com números ou métricas" },
    { ok: skillsArr.length >= 5, pts: 15, label: "5 ou mais palavras-chave em Habilidades" }
  ];
  return { score: checks.reduce((a, c) => a + (c.ok ? c.pts : 0), 0), checks };
}

function renderPreviewAndScore() {
  const contactParts = [state.city, state.phone, state.email, state.link].filter(Boolean).map(esc);
  const expsHtml = (state.exps || []).filter(e => e.role || e.company || e.bullets).map(e => {
    const bullets = (e.bullets || "").split("\n").map(l => l.trim()).filter(Boolean);
    return `
      <div class="cv-entry">
        <div class="cv-entry-head">
          <span>${esc(e.role)}${e.company ? " — " + esc(e.company) : ""}</span>
          <span>${esc(e.period)}</span>
        </div>
        ${bullets.length ? `<ul class="cv-bullets">${bullets.map(b => `<li>${esc(b.replace(/^[-•*]\s*/, ""))}</li>`).join("")}</ul>` : ""}
      </div>
    `;
  }).join("");
  const edusHtml = (state.edus || []).filter(e => e.course || e.school).map(e => `
    <div class="cv-entry">
      <div class="cv-entry-head"><span>${esc(e.course)}</span><span>${esc(e.period)}</span></div>
      ${e.school ? `<div class="cv-entry-sub">${esc(e.school)}</div>` : ""}
    </div>
  `).join("");
  const skillsClean = (state.skills || "").split(",").map(s => s.trim()).filter(Boolean).map(esc).join(" • ");

  document.getElementById("cvSheet").innerHTML = `
    <h2 class="cv-name">${esc(state.name || "Seu Nome Completo")}</h2>
    ${state.role ? `<div class="cv-role">${esc(state.role)}</div>` : ""}
    <div class="cv-contact">${contactParts.join(" | ") || "Cidade, UF | (00) 00000-0000 | email@exemplo.com"}</div>
    ${state.summary ? `<h3 class="cv-sec">Resumo Profissional</h3><p>${esc(state.summary)}</p>` : ""}
    ${expsHtml ? `<h3 class="cv-sec">Experiência e Projetos</h3>${expsHtml}` : ""}
    ${edusHtml ? `<h3 class="cv-sec">Formação Acadêmica</h3>${edusHtml}` : ""}
    ${skillsClean ? `<h3 class="cv-sec">Habilidades e Competências</h3><div class="cv-skills">${skillsClean}</div>` : ""}
  `;

  const isEmpty = !((state.name || "").trim() || (state.summary || "").trim() || (state.skills || "").trim());
  const { score, checks } = computeATS();
  const tone = isEmpty ? "var(--ct-fg-faint)" : score >= 85 ? "var(--ct-success)" : score >= 55 ? "var(--ct-warning)" : "var(--ct-danger)";
  document.getElementById("atsPillText").textContent = isEmpty ? "ATS · Comece" : `ATS ${score}/100`;
  document.getElementById("atsScoreModal").textContent = score;
  const ring = document.getElementById("ring");
  ring.setAttribute("stroke-dasharray", `${isEmpty ? 0 : score} 100`); ring.style.stroke = tone;
  document.getElementById("atsBar").setAttribute("value", score);
  document.getElementById("atsHint").textContent =
    isEmpty ? "Ainda sem dados — preencha seu nome ou carregue um exemplo pronto para avaliar."
    : score >= 85 ? "Excelente estrutura para sistemas ATS."
    : score >= 55 ? "Bom caminho — complete os itens pendentes abaixo."
    : "Adicione mais detalhes e números mensuráveis.";
  document.getElementById("atsChecks").innerHTML = checks.map(c =>
    `<li class="${c.ok ? "ok" : "miss"}"><ct-icon name="${c.ok ? "check-circle" : "circle"}" size="20" label="${c.ok ? "Feito" : "Falta"}"></ct-icon><span>${esc(c.label)}</span></li>`
  ).join("");
}

function buildPlainText() {
  const lines = [];
  if (state.name) lines.push(state.name.toUpperCase());
  if (state.role) lines.push(state.role);
  const contact = [state.city, state.phone, state.email, state.link].filter(Boolean).join(" | ");
  if (contact) lines.push(contact);
  if (state.summary) lines.push("", "RESUMO PROFISSIONAL", state.summary.trim());
  const validExps = (state.exps || []).filter(e => e.role || e.company || e.bullets);
  if (validExps.length) {
    lines.push("", "EXPERIÊNCIA E PROJETOS");
    validExps.forEach(e => {
      lines.push(`${e.role || ""}${e.company ? " — " + e.company : ""}${e.period ? " (" + e.period + ")" : ""}`);
      (e.bullets || "").split("\n").map(l => l.trim()).filter(Boolean).forEach(b => lines.push("- " + b.replace(/^[-•*]\s*/, "")));
    });
  }
  const validEdus = (state.edus || []).filter(e => e.course || e.school);
  if (validEdus.length) {
    lines.push("", "FORMAÇÃO ACADÊMICA");
    validEdus.forEach(e => lines.push(`${e.course || ""}${e.school ? " — " + e.school : ""}${e.period ? " (" + e.period + ")" : ""}`));
  }
  if (state.skills) lines.push("", "HABILIDADES E COMPETÊNCIAS", state.skills.trim());
  return lines.join("\n");
}

[["fName","name"],["fRole","role"],["fCity","city"],["fPhone","phone"],["fEmail","email"],["fLink","link"],["fSummary","summary"],["fSkills","skills"]]
  .forEach(([id, key]) => {
    document.getElementById(id).addEventListener("input", e => {
      state[key] = e.target.value; saveState(); renderPreviewAndScore();
    });
  });

document.getElementById("expList").addEventListener("input", e => {
  const i = e.target.dataset.exp, k = e.target.dataset.k;
  if (i !== undefined && k) { state.exps[Number(i)][k] = e.target.value; saveState(); renderPreviewAndScore(); }
});
document.getElementById("expList").addEventListener("click", e => {
  const i = e.target.dataset.delExp;
  if (i !== undefined) { state.exps.splice(Number(i), 1); saveState(); renderExpInputs(); renderPreviewAndScore(); }
});
document.getElementById("eduList").addEventListener("input", e => {
  const i = e.target.dataset.edu, k = e.target.dataset.k;
  if (i !== undefined && k) { state.edus[Number(i)][k] = e.target.value; saveState(); renderPreviewAndScore(); }
});
document.getElementById("eduList").addEventListener("click", e => {
  const i = e.target.dataset.delEdu;
  if (i !== undefined) { state.edus.splice(Number(i), 1); saveState(); renderEduInputs(); renderPreviewAndScore(); }
});

document.getElementById("btnAddExp").addEventListener("click", () => {
  state.exps.push({ role: "", company: "", period: "", bullets: "" }); saveState(); renderExpInputs();
});
document.getElementById("btnAddEdu").addEventListener("click", () => {
  state.edus.push({ course: "", school: "", period: "" }); saveState(); renderEduInputs();
});

document.getElementById("btnStartExample").addEventListener("click", () => openModal("modalOptions"));
document.getElementById("btnAtsModal").addEventListener("click", () => openModal("modalAts"));

document.querySelectorAll("[data-preset]").forEach(btn => {
  btn.addEventListener("click", () => {
    state = JSON.parse(JSON.stringify(PRESETS[btn.dataset.preset]));
    saveState(); syncInputsFromState(); closeAllModals();
    showToast("Exemplo carregado! Edite com seus dados.");
  });
});

document.getElementById("btnClear").addEventListener("click", () => {
  const btn = document.getElementById("btnClear");
  if (!clearArmed) {
    clearArmed = true;
    btn.textContent = "Confirmar limpeza? (clique novamente)";
    return;
  }
  clearArmed = false;
  state = { name: "", role: "", city: "", phone: "", email: "", link: "", summary: "", exps: [{ role: "", company: "", period: "", bullets: "" }], edus: [{ course: "", school: "", period: "" }], skills: "" };
  saveState(); syncInputsFromState(); closeAllModals();
  showToast("Campos limpos.");
});

document.getElementById("btnPrint").addEventListener("click", () => window.print());
document.getElementById("btnCopy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(buildPlainText());
    closeAllModals();
    showToast("Texto ATS copiado para colar na Gupy ou LinkedIn.");
  } catch (e) { Kit.toast("Não foi possível copiar automaticamente.", "danger"); }
});

const vista = document.getElementById("vista");
vista.addEventListener("change", () => { document.body.dataset.vista = vista.value; });

syncInputsFromState();
})();
