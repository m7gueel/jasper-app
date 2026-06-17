# Jasper App

Frontend de loja de assinaturas e entretenimento, inspirado no fluxo do Chippu Place. Construído com **Next.js 16**, **React 19** e **Tailwind CSS 4**.

O projeto é **white-label**: nome do site, domínio, e-mail e créditos são configurados por variáveis de ambiente — sem precisar alterar código.

---

## Funcionalidades

- **Home** com carrossel hero, destaques da semana, assinaturas e produtos
- **Busca** no header com painel de resultados (assinaturas + produtos)
- **Páginas de assinatura** (`/subscription/[slug]`) com planos e checkout
- **Detalhe de títulos** (`/card/[slug]`) com dados de APIs públicas (TVMaze, JustWatch)
- **Carrinho e checkout** (`/cart`, `/checkout/*`) com fluxo de pagamento e cadastro
- **Modais de autenticação** (login, cadastro, recuperar senha)
- **Footer** configurável com links, e-mail de contato e créditos do desenvolvedor

---

## Requisitos

- Node.js 20+
- npm 10+

---

## Instalação

```bash
git clone <url-do-repositorio>
cd jasper-app
npm install
```

### Variáveis de ambiente

Copie o exemplo e ajuste com os dados do seu site:

```bash
cp .env.example .env.local
```

| Variável | Obrigatória | Descrição |
|----------|-------------|-----------|
| `NEXT_PUBLIC_SITE_NAME` | Não | Nome exibido (footer, SEO, textos). Padrão: `Jasper App` |
| `NEXT_PUBLIC_SITE_NAME_LOGO` | Não | Texto do logo (header/footer). Padrão: `jasper` |
| `NEXT_PUBLIC_SITE_DOMAIN` | Não | Domínio sem `https://`. Padrão: `jasper.app` |
| `NEXT_PUBLIC_SITE_URL` | Não | URL completa. Padrão: `https://` + domínio |
| `NEXT_PUBLIC_SITE_EMAIL` | Não | E-mail de contato. Padrão: `contato@` + domínio |
| `NEXT_PUBLIC_SITE_DESCRIPTION` | Não | Meta description do site |
| `NEXT_PUBLIC_SITE_STORAGE_PREFIX` | Não | Prefixo do localStorage (cartões salvos) |
| `NEXT_PUBLIC_CREDITS_AUTHOR` | Não | Créditos no footer. Padrão: `Miguel (stringw)` |
| `NEXT_PUBLIC_CREDITS_URL` | Não | Link opcional nos créditos (ex.: GitHub) |

**Exemplo** para outro site:

```env
NEXT_PUBLIC_SITE_NAME=Minha Loja
NEXT_PUBLIC_SITE_NAME_LOGO=minhaloja
NEXT_PUBLIC_SITE_DOMAIN=minhaloja.com.br
NEXT_PUBLIC_CREDITS_AUTHOR=Miguel (stringw)
NEXT_PUBLIC_CREDITS_URL=https://github.com/stringw
```

O e-mail vira automaticamente `contato@minhaloja.com.br` se você não definir `NEXT_PUBLIC_SITE_EMAIL`.

### Desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

### Build de produção

```bash
npm run build
npm start
```

---

## Estrutura do projeto

```
jasper-app/
├── public/              # Assets estáticos (imagens, ícones)
├── src/
│   ├── app/             # Rotas App Router (pages, layouts, metadata)
│   ├── components/      # Componentes React (Header, Footer, modais, etc.)
│   ├── contexts/        # Contextos (carrinho, cartões salvos)
│   └── lib/             # Dados, APIs, utilitários
│       ├── site-config.ts    # Config centralizada (env → app)
│       ├── subscriptions.ts  # Catálogo de assinaturas
│       ├── products.ts       # Catálogo de produtos
│       └── search-catalog.ts # Busca unificada
├── .env.example         # Template de variáveis (commitado)
└── .env.local           # Suas variáveis locais (não commitar)
```

### Configuração centralizada

Toda identidade do site passa por `src/lib/site-config.ts`:

- `siteConfig.name` — nome para textos e SEO
- `siteConfig.nameLogo` — logo no header/footer
- `siteConfig.email` — e-mail de contato (derivado do domínio)
- `siteConfig.url` / `siteConfig.domain` — URLs e subdomínios
- `sitePageTitle("Página")` — helper para títulos `Página | NomeDoSite`

Componentes que já usam essa config: `Header`, `Footer`, `CartHeader`, `layout.tsx`, páginas de checkout/carrinho, assinaturas, APIs externas (User-Agent), etc.

---

## Publicar no GitHub

1. Crie um repositório vazio no GitHub
2. Na pasta `jasper-app`:

```bash
git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
git add .
git commit -m "Initial commit: Jasper App storefront"
git push -u origin main
```

3. Configure as variáveis de ambiente na plataforma de deploy (Vercel, etc.) com os mesmos nomes do `.env.example`

> **Importante:** `.env.local` está no `.gitignore`. Nunca commite secrets ou `.env` com valores reais.

---

## Deploy (Vercel)

1. Importe o repositório na [Vercel](https://vercel.com)
2. Root directory: `jasper-app` (se o repo tiver só essa pasta na raiz, use `.`)
3. Adicione as variáveis `NEXT_PUBLIC_*` em **Settings → Environment Variables**
4. Deploy

---

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm start` | Servidor após build |
| `npm run lint` | ESLint |

---

## Créditos

Desenvolvido por **Miguel (stringw)**.

---

## Licença

Projeto privado — uso conforme definido pelo proprietário do repositório.
