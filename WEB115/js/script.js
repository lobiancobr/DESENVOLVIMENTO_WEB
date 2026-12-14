"use strict";
/*
 * WEB115 - REVISÃO DE SEGURANÇA
 * SEGURANÇA 1: este projeto é estático. Não armazena senhas, tokens ou
 * credenciais no JavaScript. Nunca coloque segredos no front-end.
 * SEGURANÇA 2: textContent evita interpretar entradas e respostas como HTML.
 * SEGURANÇA 3: validações no cliente são apenas usabilidade. Sistemas com
 * back-end DEVEM validar e autorizar operações novamente no servidor.
 * SEGURANÇA 4: endpoints de APIs são fixos e usam HTTPS.
 */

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

// SEGURANÇA WEB115: limitar tamanho da entrada e exibir via textContent.
function personalizarTitulo() {
  const nomeVisitante = campoNome.value.trim().slice(0, 50);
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

// SEGURANÇA WEB115: preventDefault impede enviar dados pessoais por GET.
// A página não possui backend: não simular um envio real.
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

// SEGURANÇA WEB115: aceitar somente URLs HTTPS de serviços conhecidos.
// Esta restrição no navegador é defesa adicional, NÃO substitui controles no servidor.
const ORIGENS_PERMITIDAS = new Set(["https://viacep.com.br", "https://api.github.com"]);
async function buscarJSON(url) {
  const endereco = new URL(url);
  if (endereco.protocol !== "https:" || !ORIGENS_PERMITIDAS.has(endereco.origin)) {
    throw new Error("Origem da API não autorizada.");
  }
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
  // SEGURANÇA WEB115: somente 8 dígitos entram no caminho da URL.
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
  // SEGURANÇA WEB115: validar identificador e codificar segmento da URL.
  const usuario = document.querySelector("#usuario-github").value.trim();
  if (!formGitHub.reportValidity() || !/^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/.test(usuario)) {
    statusGitHub.textContent = "Nome de usuário inválido.";
    return;
  }
  definirEstado(statusGitHub, botaoGitHub, "Consultando GitHub...", true);
  try {
    const dados = await buscarJSON(`https://api.github.com/users/${encodeURIComponent(usuario)}`);
    // SEGURANÇA WEB115: conteúdo de APIs sempre como texto, não innerHTML.
    document.querySelector("#github-nome").textContent = dados.name || dados.login;
    document.querySelector("#github-bio").textContent = dados.bio || "Sem biografia pública.";
    document.querySelector("#github-repos").textContent = String(dados.public_repos ?? 0);
    const avatar = document.querySelector("#github-avatar");
    // SEGURANÇA WEB115: conferir a origem da imagem retornada pela API.
    const avatarURL = new URL(dados.avatar_url);
    if (avatarURL.protocol === "https:" && avatarURL.hostname === "avatars.githubusercontent.com") {
      avatar.src = avatarURL.href;
    } else {
      avatar.removeAttribute("src");
    }
    avatar.alt = `Avatar público de ${dados.login}`;
    const link = document.querySelector("#github-link");
    // SEGURANÇA WEB115: evitar URL externa arbitrária retornada por terceiros.
    link.href = `https://github.com/${encodeURIComponent(dados.login)}`;
    resultadoGitHub.hidden = false;
    statusGitHub.textContent = "Perfil encontrado.";
  } catch (erro) {
    statusGitHub.textContent = "Perfil não encontrado ou API indisponível. Tente novamente.";
  } finally {
    botaoGitHub.disabled = false;
    botaoGitHub.setAttribute("aria-busy", "false");
  }
}
formGitHub.addEventListener("submit", consultarGitHub);
