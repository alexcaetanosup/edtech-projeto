# Projeto EdTech - Plataforma de Aprendizagem.

## Sobre o Projeto

Este projeto é uma implementação completa de uma plataforma educacional (EdTech) desenvolvida como parte de um teste técnico para desenvolvedor frontend. A aplicacao foi construida utilizando apenas HTML5, CSS3 e JavaScript puro (Vanilla), sem dependencias de frameworks ou bibliotecas externas.

## Requisitos Atendidos

### Obrigatorios

- HTML5 semantico
- CSS3 puro (sem frameworks como Bootstrap ou Tailwind)
- JavaScript Vanilla (sem React, Vue, Angular ou jQuery)
- Layout responsivo (desktop e mobile)
- Player de video funcional com suporte a YouTube
- Player de audio com controles nativos
- Slider de imagens com estados normal, hover e disabled
- Cards interativos com expansao ao clicar
- Atividade discursiva com textarea e persistencia
- Atividade objetiva com checkboxes e persistencia
- FAQ Accordion com destaque visual
- Persistencia de dados via sessionStorage

### Diferenciais Implementados

- Sistema de videos aleatorios (troca de conteudo com um clique)
- Menu lateral com 494 projetos (gerados dinamicamente)
- Busca e filtro de projetos por status
- Lazy loading para a lista de projetos
- Navegacao entre secoes (Home, About, Services, Contact)
- Menu mobile responsivo
- Animacoes suaves e transicoes
- Acessibilidade (navegacao por teclado, labels, ARIA)

## Estrutura do Projeto

edtech-frontend/
│
├── index.html # Estrutura principal da pagina
├── css/
│ └── style.css # Estilos completos e responsivos
├── js/
│ ├── main.js # Sistema principal e navegacao
│ ├── activities.js # Atividades e persistencia
│ ├── slider.js # Slider de imagens
│ ├── cards.js # Cards interativos
│ └── accordion.js # FAQ Accordion
└── README.md # Documentacao do projeto

## Como Executar o Projeto

- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Conexao com internet (para carregar midias externas)

1. Clone o repositorio:

git clone https://github.com/alexcaetanosup/edtech-projeto.git

Acesse a pasta do projeto:
cd edtech-projeto

Abra o arquivo index.html em seu navegador

Funcionalidades
Player de Video
Reproducao de videos do YouTube diretamente na pagina

Botao "Video Aleatorio" que troca o conteudo do player dinamicamente

Controles completos (play, pause, volume, tela cheia)

Sistema de Projetos
Menu lateral com 494 projetos

Busca por nome do projeto

Filtro por status (Concluido, Em andamento, Pendente)

Carregamento progressivo (lazy loading)

Atividades
Discursiva: Campo de texto com salvamento automatico, feedback visual e botoes Responder/Alterar

Objetiva: Multipla escolha com checkbox, destaque visual e persistencia das respostas

FAQ Accordion
Perguntas frequentes organizadas em formato acordeao

Apenas um item aberto por vez

Destaque em verde quando ativo

Suporte a teclado (Enter e Espaco)

Persistencia de Dados
O sistema utiliza sessionStorage para manter os seguintes dados:

Respostas das atividades (discursiva e objetiva)

Estado de abertura dos cards

Estado de abertura do accordion

Ultimo projeto selecionado

Estado de abertura do menu Projects

Ao recarregar a pagina, todas as informacoes sao restauradas automaticamente.

Responsividade
O layout se adapta aos seguintes breakpoints:

Desktop: > 768px

Tablet: 768px

Mobile: < 768px

Funcionalidades responsivas:

Menu lateral recolhivel no mobile

Header com menu hamburguer

Grids que se reorganizam

Player de video com tamanho ajustavel

Acessibilidade
O projeto implementa:

HTML semantico (header, nav, main, section, article)

Labels associados aos inputs

Atributos ARIA (aria-expanded, aria-label)

Navegacao por teclado (Tab, Enter, Espaco, Setas)

Contraste adequado entre texto e fundo

Estados de foco visiveis

Decisoes Tecnicas
Arquitetura
Separacao de responsabilidades em modulos independentes

Classes JavaScript para componentes reutilizaveis (Slider, Cards, Accordion)

Eventos DOM para interatividade

Persistencia
Escolha do sessionStorage em vez de localStorage para nao persistir dados entre sessoes

Salvamento do estado completo (conteudo, feedback, estado dos botoes)

Performance
Lazy loading para imagens e projetos

Debounce em eventos de busca

Animacoes com transform e opacity (GPU accelerated)

Navegadores Suportados
Google Chrome (ultima versao)

Mozilla Firefox (ultima versao)

Microsoft Edge (ultima versao)

Safari (ultima versao)

Autor
Desenvolvido como projeto de avaliacao tecnica para vaga de Desenvolvedor Frontend.

Licenca
Este projeto e de uso exclusivo para fins de avaliacao.

## ✅ Resumo final dos arquivos gerados:

| Arquivo             | Status      | Descrição                                 |
| ------------------- | ----------- | ----------------------------------------- |
| `index.html`        | ✅ Pronto   | Estrutura completa sem emojis             |
| `css/style.css`     | ✅ Pronto   | Estilos organizados e responsivos         |
| `js/main.js`        | ✅ Pronto   | Sistema principal com comentários em PT   |
| `js/activities.js`  | ✅ Pronto   | Atividades com persistência               |
| `js/slider.js`      | ✅ Pronto   | Slider com classes                        |
| `js/cards.js`       | ✅ Pronto   | Cards expansíveis                         |
| `js/accordion.js`   | ✅ Pronto   | FAQ Accordion                             |
| `README.md`         | ✅ Pronto   | Documentação profissional                 |
| ------------------- | ----------- | ----------------------------------------- |
