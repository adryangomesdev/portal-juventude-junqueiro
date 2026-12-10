# Portal Juventude Junqueiro (Front-end)

Aplicação Web Single Page Application (SPA) desenvolvida para a **Secretaria Municipal de Juventude de Junqueiro/AL**, reunindo oportunidades de capacitação, divulgação de ações e eventos, mural de notícias, canal de contato e o **Banco de Ideias (Ouvidoria Cidadã)** integrado à API RESTful. 

## Arquitetura e Padrões Aplicados

Visando a separação de responsabilidades (camada **View** na arquitetura MVC) e uma experiência fluida sem recarregamento de página, o projeto foi estruturado com:

- **Single Page Application (SPA) & Hash Routing:** Roteamento client-side próprio (`resolveRoute`) baseado em `window.location.hash`, renderizando dinamicamente as páginas e gerenciando o estado ativo da navegação.
- **Provider / Factory Pattern:** Centralizado nas funções `getSvgIcon()` e `getColorClasses()` para padronizar a criação dinâmica de ícones vetoriais e paletas visuais dos componentes.
- **Comunicação Stateless (REST + JWT):** Integração assíncrona via `fetch` com a API Back-end, gerenciando o ciclo de vida do token JWT no `localStorage` (`smj_auth_token`) e enviando o cabeçalho `Authorization: Bearer <token>` nas rotas protegidas.
- **Design System Responsivo & Dark Mode Reativo:** Estilização construída com Tailwind CSS v4, alternância de tema claro/escuro persistida em `localStorage` e formas geométricas assimétricas customizadas.

## Tecnologias Utilizadas

Este projeto foi construído utilizando as seguintes tecnologias e ferramentas:

- **Linguagem & Marcação:** JavaScript (ES6+ Modules) & HTML5
- **Estilização:** Tailwind CSS (`v4`) com suporte nativo a Dark Mode (`@custom-variant dark`) e tipografia Google Fonts (`Outfit`, `Figtree` e `JetBrains Mono`)
- **Build Tool & Servidor de Desenvolvimento:** Vite
- **Autenticação & Segurança:** Fluxo OAuth2 Social (Google e Facebook) integrado ao Back-end com retorno via `#/oauth-callback` e armazenamento de JWT
- **Deploy:** Vercel (`https://portal-juventude-junqueiro.vercel.app`)

## Pré-requisitos

Antes de começar, certifique-se de ter as seguintes ferramentas instaladas em sua máquina:

- **Node.js** (versão `18` ou superior) e **npm** instalados.
- **Git** para clonar o repositório.
- Uma instância da **API Portal Juventude Junqueiro** em execução (localmente em `http://localhost:8080` ou em produção).

## Instalação e Configuração

1. **Clone o repositório:**

   ```bash
   git clone [https://github.com/adryangomesdev/portal-juventude-junqueiro](https://github.com/adryangomesdev/portal-juventude-junqueiro)
   cd portal-juventude-junqueiro
   ```

2. **Instale as dependências:**

   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente (`.env`):**
   Crie um arquivo `.env` na raiz do projeto apontando para a URL base da API Back-end:

   ```env
   # URL da API Back-end (Local ou Produção no Render)
   VITE_API_URL=http://localhost:8080
   ```

## Como Executar o Projeto

Você pode rodar o servidor de desenvolvimento diretamente pelo terminal utilizando o **Vite**:

```bash
npm run dev
```

A aplicação estará disponível por padrão em: `http://localhost:5173`

### Build de Produção

Para gerar os arquivos estáticos otimizados para deploy (`dist/`):

```bash
npm run build
```

Para pré-visualizar localmente o build gerado:

```bash
npm run preview
```

## Principais Funcionalidades / Rotas da SPA

| Rota (Hash) | Descrição | Autenticação |
| ----- | ----- | ----- |
| `#/` | Página inicial com banner institucional, pilares, esteira horizontal de ações, plataformas em destaque, notícias recentes e depoimentos | Pública |
| `#/oportunidades` | Catálogo das plataformas gratuitas (ID Jovem, OxeTech, Senac, MEC, etc.) com filtro por categoria e busca em tempo real | Pública |
| `#/sobre` | Apresentação institucional da Secretaria Municipal de Juventude, vídeo institucional, Missão, Visão e Valores | Pública |
| `#/noticias` | Mural completo de notícias e comunicados oficiais com modal de leitura detalhada | Pública |
| `#/depoimentos` | Relatos de jovens participantes e modal integrado com vídeos das entrevistas (Instagram Reels) | Pública |
| `#/acao/{id}` | Dossiês detalhados das ações da Secretaria com galerias de fotos, ficha técnica e lightbox de visualização | Pública |
| `#/contato` | Formulário de contato com máscara automática de telefone integrado ao endpoint `POST /api/contato` | Pública |
| `#/propostas` | Banco de Ideias (Ouvidoria): listagem pública, criação de propostas, votação com barra de progresso (meta de 20 apoios) e exclusão | Pública (leitura) / Requer JWT (escrita) |
| `#/login` | Tela de acesso rápido via Google ou Facebook (com verificação prévia de disponibilidade da API em `/api/health`) | Pública |
| `#/oauth-callback` | Rota de retorno que captura o token JWT gerado pelo Back-end, salva a sessão e redireciona para o início | Pública (Callback) |
| `#/perfil` | Painel do jovem autenticado (`GET /api/usuarios/me`), encerramento de sessão e exclusão permanente de cadastro conforme a LGPD (`DELETE /api/usuarios/me`) | Requer JWT |
| `#/privacidade` e `#/termos` | Páginas institucionais de Política de Privacidade (conformidade LGPD, Google e Meta) e Termos de Uso | Pública |
