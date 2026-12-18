# Marcelo Boff — Portfólio

Site pessoal de [Marcelo Boff](https://marcelo-boff.vercel.app), desenvolvedor full stack (Top 3% Toptal).

## Objetivo

Apresentar, de forma simples e direta, quem eu sou profissionalmente: experiência, stack do dia a dia, formação e certificações, com um canal de contato para novos projetos. O site é bilíngue (português e inglês).

## Como é construído

- **Next.js 16** (App Router) com **React 19** e **TypeScript**
- **Tailwind CSS v4** para o estilo
- Rotas por idioma em `src/app/[lang]` (`/br` e `/en`); os textos ficam em `src/lib/dictionaries`
- Animações feitas à mão com CSS e `IntersectionObserver`, sem bibliotecas, respeitando o "reduzir movimento" do sistema
- Formulário de contato que envia e-mail via rota de API (`src/app/api/contact`)
- Deploy na **Vercel**

## Rodando localmente

```bash
pnpm install
pnpm dev
```

Acesse http://localhost:3000.

Para o formulário de contato funcionar, crie um `.env.local` com:

```
GMAIL_EMAIL=seu-email@gmail.com
GMAIL_PASSWORD=sua-senha-de-app
```
