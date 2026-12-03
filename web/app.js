const get = (id) => document.getElementById(id);
const messages = get("messages");
const input = get("message");
const mode = get("mode");
const form = document.querySelector("form");
const send = form.querySelector("button");
let history = [];
let knowledge = [];
const normalize = (value) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function addMessage(role, content, sources = []) {
  const bubble = document.createElement("article");
  bubble.className = "bubble " + role;
  const author = document.createElement("strong");
  author.textContent = role === "user" ? "Você" : "Copiloto";
  bubble.append(author, document.createTextNode(content));
  if (sources.length) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Orientações consultadas";
    details.append(summary);
    for (const source of sources) {
      const paragraph = document.createElement("p");
      paragraph.className = "source";
      paragraph.textContent = source.id + " · " + source.titulo + " — " + source.orientacao;
      details.append(paragraph);
    }
    bubble.append(details);
  }
  messages.append(bubble);
  messages.scrollTop = messages.scrollHeight;
}

function reset() {
  history = [];
  messages.replaceChildren();
  get("error").textContent = "";
  get("mode-note").textContent = mode.value === "ai"
    ? "Respostas geradas pelo modelo local com apoio da base."
    : "Respostas de exemplo para percorrer os fluxos.";
  addMessage("assistant", "Oi! Conte o que aconteceu ao tentar acessar sua aula.");
}

function demonstrate(message) {
  const words = normalize(message);
  const previous = normalize(history.filter((entry) => entry.role === "user")
    .at(-1)?.content || "");
  const urgent = /ao vivo|cinco minutos|5 minutos|comec/.test(words);
  let id;
  let resposta;
  if (urgent) {
    id = "AVA-01";
    resposta = "Se a aula está para começar, confira rapidamente os avisos da turma. Se o link continuar indisponível, procure o canal institucional de suporte que você usa e informe disciplina, horário e a mensagem de erro, se houver.";
  } else if (/gravacao|gravada|replay/.test(words)) {
    id = "AVA-02";
    resposta = "Confira se há um aviso sobre a disponibilização da gravação. Se ela já deveria estar disponível e ainda não aparece, informe ao suporte a disciplina e a data da aula.";
  } else if (/video|nao carrega|tela preta/.test(words)) {
    id = "AVA-04";
    resposta = "Tente recarregar a página e conferir a conexão. Se continuar, teste outro navegador atualizado. Anote a mensagem de erro para informar ao suporte, caso precise.";
  } else if ((/aula/.test(words) && !/login|senha|conta/.test(words)) || (/aula/.test(previous) && /hoje|link/.test(words))) {
    resposta = "Você está tentando entrar em uma aula ao vivo ou encontrar uma gravação?";
  } else if (/login|senha|conta|entrar/.test(words)) {
    id = "AVA-03";
    resposta = "Confira se está no endereço institucional que você costuma usar. Se esqueceu a senha, use a opção de recuperação da tela de login, caso apareça. Se a conta estiver bloqueada, procure o suporte institucional.";
  } else {
    resposta = "A base demonstrativa não cobre essa dúvida. Se ela for sobre o acesso a uma aula, conte em que etapa você travou.";
  }
  return {resposta, fontes: knowledge.filter((source) => source.id === id)};
}

async function submit(event) {
  event.preventDefault();
  const question = input.value.trim();
  if (!question || send.disabled) return;
  send.disabled = true;
  mode.disabled = true;
  get("reset").disabled = true;
  get("error").textContent = mode.value === "ai" ? "Gerando orientação…" : "";
  const count = messages.children.length;
  addMessage("user", question);
  input.value = "";
  try {
    let result;
    if (mode.value === "demo") {
      result = demonstrate(question);
    } else {
      const response = await fetch("/api/chat", {
        method: "POST", headers: {"Content-Type": "application/json"},
        body: JSON.stringify({mensagem: question, historico: history.slice(-6)})
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.erro);
      result = data;
    }
    addMessage("assistant", result.resposta, result.fontes);
    history.push({role: "user", content: question},
                 {role: "assistant", content: result.resposta.slice(0, 1400)});
    history = history.slice(-6);
    get("error").textContent = "";
  } catch (error) {
    if (messages.children.length > count) messages.lastElementChild.remove();
    input.value = question;
    get("error").textContent = error instanceof SyntaxError
      ? "A IA local precisa do servidor iniciado com python app.py." : error.message;
  } finally {
    send.disabled = false;
    mode.disabled = false;
    get("reset").disabled = false;
    input.focus();
  }
}

form.addEventListener("submit", submit);
mode.addEventListener("change", reset);
get("reset").addEventListener("click", reset);
for (const button of document.querySelectorAll(".topics button")) {
  button.addEventListener("click", () => {
    input.value = button.textContent;
    form.requestSubmit();
  });
}
fetch("base.json").then((response) => {
  if (!response.ok) throw new Error();
  return response.json();
}).then((data) => {
  knowledge = data;
  for (const doc of data) {
    const item = document.createElement("p");
    item.textContent = doc.id + " · " + doc.titulo + " — " + doc.orientacao;
    get("knowledge").append(item);
  }
}).catch(() => { get("knowledge").textContent = "Base indisponível nesta sessão."; });
reset();
