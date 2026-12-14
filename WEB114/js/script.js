"use strict";

// WEB113 - DOM e eventos. Nenhum dado e enviado a um servidor.
// 1. Dados e funcoes reaproveitados da WEB112
const perfil = {
  nome: "Tio LOBIANCO",
  curso: "ADS e Jogos Digitais",
  tecnologiaFavorita: "JavaScript"
};

function apresentarAluno(nome, curso) {
  return `Olá! Eu sou ${nome} e trabalho com ${curso}.`;
}

// 2. Referencias aos elementos da pagina
const titulo = document.querySelector("#titulo-principal");
const sobre = document.querySelector("#sobre");
const resposta = document.querySelector("#resposta-apresentacao");
const campoNome = document.querySelector("#nome-visitante");
const numeroCliques = document.querySelector("#numero-cliques");
const botaoTema = document.querySelector("#btn-tema");
const formulario = document.querySelector("#form-contato");
const statusFormulario = document.querySelector("#status-form");

// 3. Funcoes de interacao
function mostrarApresentacao() {
  resposta.textContent = apresentarAluno(perfil.nome, perfil.curso);
}

function destacarSobre() {
  sobre.classList.toggle("card-destaque");
}

function personalizarTitulo() {
  const nomeVisitante = campoNome.value.trim();
  if (!nomeVisitante) {
    resposta.textContent = "Digite seu nome antes de personalizar o título.";
    campoNome.focus();
    return;
  }
  titulo.textContent = `Bem-vindo(a), ${nomeVisitante}!`;
  resposta.textContent = "Título atualizado com sucesso.";
}

let cliques = 0;
function adicionarClique() {
  cliques += 1;
  numeroCliques.textContent = String(cliques);
}
function zerarCliques() {
  cliques = 0;
  numeroCliques.textContent = "0";
}

function alternarTema() {
  const escuro = document.body.classList.toggle("tema-escuro");
  botaoTema.setAttribute("aria-pressed", String(escuro));
  botaoTema.textContent = escuro ? "Ativar modo claro" : "Ativar modo escuro";
}

function simularEnvio(evento) {
  evento.preventDefault();
  if (!formulario.reportValidity()) return;
  statusFormulario.textContent = "Formulário validado! O envio ao servidor será estudado posteriormente.";
}

// 4. Eventos: separar comportamento do HTML
document.querySelector("#btn-apresentar").addEventListener("click", mostrarApresentacao);
document.querySelector("#btn-destacar").addEventListener("click", destacarSobre);
document.querySelector("#btn-personalizar").addEventListener("click", personalizarTitulo);
document.querySelector("#btn-contar").addEventListener("click", adicionarClique);
document.querySelector("#btn-zerar").addEventListener("click", zerarCliques);
botaoTema.addEventListener("click", alternarTema);
formulario.addEventListener("submit", simularEnvio);


// ============================================================
// WEB114 - APIs e JSON
// 5. Funcoes auxiliares: estado da interface e requisicoes
// ============================================================
function definirEstado(status, botao, mensagem, carregando = false) {
  status.textContent = mensagem;
  botao.disabled = carregando;
  botao.setAttribute("aria-busy", String(carregando));
}

async function buscarJSON(url) {
  const resposta = await fetch(url, { headers: { Accept: "application/json" } });
  if (!resposta.ok) {
    throw new Error(`Falha na consulta (HTTP ${resposta.status}).`);
  }
  return resposta.json();
}

// 6. ViaCEP: validar, buscar e apresentar dados
const formCEP = document.querySelector("#form-cep");
const statusCEP = document.querySelector("#status-cep");
const botaoCEP = document.querySelector("#btn-cep");
const resultadoCEP = document.querySelector("#resultado-cep");

async function consultarCEP(evento) {
  evento.preventDefault();
  resultadoCEP.hidden = true;
  const cep = document.querySelector("#cep").value.replace(/\D/g, "");
  if (cep.length !== 8) {
    statusCEP.textContent = "Informe um CEP com exatamente 8 dígitos.";
    return;
  }
  definirEstado(statusCEP, botaoCEP, "Consultando CEP...", true);
  try {
    const dados = await buscarJSON(`https://viacep.com.br/ws/${cep}/json/`);
    if (dados.erro) {
      statusCEP.textContent = "CEP não encontrado.";
      return;
    }
    document.querySelector("#cep-logradouro").textContent = dados.logradouro || "Não informado";
    document.querySelector("#cep-bairro").textContent = dados.bairro || "Não informado";
    document.querySelector("#cep-cidade").textContent = dados.localidade || "Não informado";
    document.querySelector("#cep-estado").textContent = dados.uf || "Não informado";
    resultadoCEP.hidden = false;
    statusCEP.textContent = "Consulta concluída.";
  } catch (erro) {
    console.error("Erro ao consultar CEP:", erro);
    statusCEP.textContent = "Não foi possível consultar o CEP. Tente novamente.";
  } finally {
    botaoCEP.disabled = false;
    botaoCEP.setAttribute("aria-busy", "false");
  }
}
formCEP.addEventListener("submit", consultarCEP);

// 7. GitHub: segunda API, com os mesmos conceitos
const formGitHub = document.querySelector("#form-github");
const statusGitHub = document.querySelector("#status-github");
const botaoGitHub = document.querySelector("#btn-github");
const resultadoGitHub = document.querySelector("#resultado-github");

async function consultarGitHub(evento) {
  evento.preventDefault();
  resultadoGitHub.hidden = true;
  const usuario = document.querySelector("#usuario-github").value.trim();
  if (!formGitHub.reportValidity()) return;
  definirEstado(statusGitHub, botaoGitHub, "Consultando GitHub...", true);
  try {
    const dados = await buscarJSON(`https://api.github.com/users/${encodeURIComponent(usuario)}`);
    document.querySelector("#github-nome").textContent = dados.name || dados.login;
    document.querySelector("#github-bio").textContent = dados.bio || "Sem biografia pública.";
    document.querySelector("#github-repos").textContent = String(dados.public_repos ?? 0);
    const avatar = document.querySelector("#github-avatar");
    avatar.src = dados.avatar_url;
    avatar.alt = `Avatar público de ${dados.login}`;
    const link = document.querySelector("#github-link");
    link.href = dados.html_url;
    resultadoGitHub.hidden = false;
    statusGitHub.textContent = "Perfil encontrado.";
  } catch (erro) {
    console.error("Erro ao consultar GitHub:", erro);
    statusGitHub.textContent = "Perfil não encontrado ou API indisponível. Tente novamente.";
  } finally {
    botaoGitHub.disabled = false;
    botaoGitHub.setAttribute("aria-busy", "false");
  }
}
formGitHub.addEventListener("submit", consultarGitHub);
