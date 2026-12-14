# Desenvolvimento Web | ADS

**Material didático de Desenvolvimento Web**  
**Carga planejada:** 15 encontros de 2 horas (30 horas)  
**Público-alvo:** estudantes de Análise e Desenvolvimento de Sistemas (ADS)

> **Da primeira página HTML a uma aplicação Web interativa, acessível, responsiva e publicada.**

## 📚 Sobre o repositório

Este repositório reúne os materiais, exemplos de código e atividades práticas da disciplina **Desenvolvimento Web**. O objetivo é ensinar os fundamentos da Web de maneira **progressiva**, conectando cada conceito a um projeto que evolui durante o semestre.

A proposta não é apenas aprender tags ou propriedades isoladas: é compreender **como páginas e aplicações Web são construídas**, como melhorar sua qualidade e como compartilhar o resultado com outras pessoas.

O percurso começa com a história e o funcionamento da Web, passa por **HTML, CSS, acessibilidade, Git, JavaScript, DOM e APIs**, e termina com noções de **segurança, publicação e apresentação do projeto final**.

## 🎯 Objetivos de aprendizagem

Ao concluir o percurso, espera-se que o estudante consiga:

- Explicar, em nível introdutório, como a Web funciona e como navegador e servidor se comunicam.
- Estruturar páginas com **HTML semântico** e formulários com validação básica.
- Aplicar princípios de **acessibilidade** e avaliar barreiras de uso.
- Construir interfaces com **CSS, Box Model, Flexbox, Grid e Mobile First**.
- Utilizar **Git e GitHub** para registrar e compartilhar a evolução do código.
- Escrever programas básicos em **JavaScript** e manipular a página pelo **DOM**.
- Consultar **APIs públicas**, interpretar **JSON** e apresentar dados na interface.
- Reconhecer riscos comuns de segurança e publicar um projeto estático documentado.

## 🧭 Organização das aulas

### Unidade 1 · Descobrindo a Web e estruturando conteúdo

| Aula | Tema | Prática ou resultado |
|---|---|---|
| **WEB101** | A Web que Usamos Todos os Dias | Investigar sites e compreender Internet, Web e sua evolução. |
| **WEB102** | Dos Sites às Aplicações Web: Entendendo os Bastidores | Observar cliente, servidor, requisições e ferramentas de desenvolvedor. |
| **WEB103** | HTML: Dando Estrutura à Informação | **Projeto 1:** Minha Presença Digital, com títulos, parágrafos, listas e links. |
| **WEB104** | HTML Semântico: Páginas Profissionais | **Evolução 1:** organizar a página com elementos semânticos. |

### Unidade 2 · Construindo interfaces e melhorando a experiência

| Aula | Tema | Prática ou resultado |
|---|---|---|
| **WEB105** | Tornando as Páginas Úteis: Imagens, Tabelas e Formulários | **Evolução 2:** imagens, dados tabulares e formulário. |
| **WEB106** | Qualidade Web: Construindo Sites para Todas as Pessoas | **Auditoria:** verificar acessibilidade e corrigir problemas. |
| **WEB107** | CSS: Transformando Estrutura em Interface | **Evolução 3:** CSS externo, cores, tipografia e identidade visual. |
| **WEB108** | Box Model e Organização Visual: Como os Navegadores Enxergam a Página | **Evolução 4:** espaçamentos, bordas e componentes reutilizáveis. |
| **WEB109** | Layouts Modernos com Flexbox e Grid | **Evolução 5:** organizar componentes e regiões da página. |
| **WEB110** | Design Responsivo: Construindo para o Mundo Real | **Evolução 6:** Mobile First, media queries e testes em diferentes telas. |

### Unidade 3 · Versionamento, programação e integração

| Aula | Tema | Prática ou resultado |
|---|---|---|
| **WEB111** | Git e GitHub: Controlando a Evolução dos Projetos | **Evolução 7:** criar repositório, commits e documentação. |
| **WEB112** | JavaScript: Dando Vida às Páginas Web | **Evolução 8:** variáveis, operadores, condições e funções. |
| **WEB113** | JavaScript e o DOM: Tornando a Página Interativa | **Evolução 9:** eventos, botões e atualização dinâmica do conteúdo. |
| **WEB114** | APIs e JSON: Conectando Sua Aplicação ao Mundo | **Evolução 10:** consumir APIs públicas e exibir respostas JSON. |

### Unidade 4 · Qualidade, segurança e entrega

| Aula | Tema | Prática ou resultado |
|---|---|---|
| **WEB115** | Segurança Web, Publicação e Apresentação do Projeto Final | **Entrega final:** revisar validações, prevenir riscos básicos, publicar e apresentar. |

## 🛠️ Projeto Integrador · Minha Presença Digital

A partir da **WEB103**, cada estudante desenvolve uma página pessoal ou portfólio que será **aperfeiçoado a cada aula**, sem precisar recomeçar do zero.

**Progressão do projeto:**

1. **WEB103–104:** conteúdo HTML e estrutura semântica.
2. **WEB105–106:** imagens, tabelas, formulário e auditoria de acessibilidade.
3. **WEB107–108:** identidade visual, Box Model e componentes.
4. **WEB109–110:** layouts com Flexbox/Grid e adaptação para dispositivos móveis.
5. **WEB111–112:** versionamento e primeiros programas JavaScript.
6. **WEB113–114:** interatividade com DOM e integração com APIs.
7. **WEB115:** revisão de segurança, documentação, publicação e apresentação.

### Requisitos esperados na entrega final

- [ ] HTML organizado e semântico.
- [ ] CSS externo, layout com Flexbox/Grid e responsividade.
- [ ] Imagens com alternativas textuais adequadas e formulários identificados.
- [ ] Verificação básica de acessibilidade e navegação por teclado.
- [ ] Interações em JavaScript usando eventos e DOM.
- [ ] Consumo de pelo menos uma API pública com tratamento de erros.
- [ ] Repositório Git com histórico de commits e README.
- [ ] Revisão de entradas e uso seguro de conteúdo externo no DOM.
- [ ] Projeto publicado e apresentado, com limitações conhecidas documentadas.

> **Nota didática:** formulários demonstrativos em hospedagem estática não enviam dados automaticamente. Validações no navegador ajudam a experiência de uso, mas **não substituem validação e controles de segurança no servidor**.

## 💻 Como estudar e executar os exemplos

1. Acompanhe as aulas **na ordem**, pois cada etapa aproveita conhecimentos anteriores.
2. Abra os arquivos da aula correspondente no **Visual Studio Code**.
3. Para exemplos HTML/CSS/JavaScript, execute `index.html` no navegador, preferencialmente com a extensão **Live Server**.
4. Use as ferramentas do desenvolvedor (`F12`), especialmente **Elements**, **Console** e **Network**.
5. Faça as atividades, teste alterações e registre suas descobertas.
6. A partir da WEB111, utilize **Git** para acompanhar a evolução do seu próprio projeto.

**Organização sugerida para um projeto prático:**

```text
meu-projeto/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── imagens/
└── README.md
```

Os nomes e a organização efetiva das pastas de aula podem variar conforme os materiais disponibilizados neste repositório.

## 🔗 Referências para estudo

### Fundamentos e desenvolvimento Web
- [MDN Web Docs](https://developer.mozilla.org/pt-BR/)
- [web.dev](https://web.dev/)
- [W3C Web Accessibility Initiative (WAI)](https://www.w3.org/WAI/)

### HTML e CSS
- [MDN: HTML](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
- [MDN: CSS](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
- [Flexbox Froggy](https://flexboxfroggy.com/#pt-br)
- [CSS Grid Garden](https://cssgridgarden.com/#pt-br)

### JavaScript e APIs
- [Guia JavaScript da MDN](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide)
- [Document Object Model (DOM)](https://developer.mozilla.org/pt-BR/docs/Web/API/Document_Object_Model)
- [Fetch API](https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API)
- [ViaCEP](https://viacep.com.br/)
- [GitHub REST API](https://docs.github.com/pt/rest)

### Versionamento, qualidade e publicação
- [Livro Pro Git (português)](https://git-scm.com/book/pt-br/v2)
- [Documentação do GitHub](https://docs.github.com/pt)
- [GitHub Pages](https://docs.github.com/pt/pages)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/)

## 👨‍🏫 Orientação didática

Este é um **repositório educacional**, não um produto pronto para produção. Os exemplos privilegiam a compreensão dos fundamentos, a prática incremental e a capacidade de explicar as decisões técnicas. Ferramentas e frameworks mais avançados podem ser estudados depois que essas bases estiverem consolidadas.

**Sugestão aos estudantes:** não se limite a copiar o código. Altere, experimente, provoque erros, observe o Console e explique o que cada mudança fez. O objetivo é aprender **a construir, compreender, testar e melhorar** aplicações Web.

---

**Desenvolvimento Web · Análise e Desenvolvimento de Sistemas**  
*Aprender fazendo, evoluindo um projeto a cada encontro.*

