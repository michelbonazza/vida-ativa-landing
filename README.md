# Vida Ativa Academia — Landing Page

Landing page institucional da **Vida Ativa Academia**, em Horizontina/RS. O projeto transforma as informações e a identidade visual observadas no perfil oficial do Instagram em uma experiência rápida, responsiva e orientada à conversão pelo WhatsApp.

## Conteúdo

- proposta de valor e diferenciais da academia;
- musculação, aulas em grupo, personal e suplementos;
- estrutura, acompanhamento e comunidade;
- horários da musculação e grade de aulas;
- apresentação do Plano Master;
- perguntas frequentes, endereço, telefone e CTAs para WhatsApp;
- SEO, Open Graph e acessibilidade básica.

> Valores e horários foram observados em julho de 2026 e aparecem no site com orientação para confirmação no WhatsApp.

## Tecnologias

- HTML semântico via React/Next.js;
- CSS responsivo e animações com preferência de movimento reduzido;
- JavaScript/TypeScript para menu, FAQ e revelação de conteúdo;
- vinext + Cloudflare Workers para build e hospedagem.

## Rodar localmente

Requer Node.js 22.13 ou superior e pnpm 11.

```bash
pnpm install
pnpm dev
```

Validação:

```bash
pnpm build
pnpm lint
pnpm test
```

## Estrutura principal

- `app/page.tsx`: conteúdo e interações da landing page;
- `app/globals.css`: identidade visual e responsividade;
- `app/layout.tsx`: metadados, SEO e compartilhamento;
- `public/images/`: imagens reais da academia e cartão social;
- `.openai/hosting.json`: configuração da hospedagem Sites/Cloudflare.

## Contato apresentado no site

- WhatsApp: `(55) 99909-4012`
- Endereço: Rua Uruguai, 1241 — Centro — Horizontina/RS
- Instagram: [@academiavidaativahz](https://www.instagram.com/academiavidaativahz/)
