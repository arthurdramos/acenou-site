# Site da Acenou (acenou.com.br)

Site estático de uma página, em português (`index.html`) e inglês (`en/index.html`), mais `privacidade.html`. Publicado pelo **GitHub Pages** a cada push na branch `main` do repositório `arthurdramos/acenou-site` (desde 24/12/2026; antes era Netlify, que ficou sem créditos). Domínio no arquivo `CNAME`; `_config.yml` tira o CLAUDE.md do ar. DNS na Hostinger: só os registros do site (A e www) apontam para o GitHub; os do e-mail (Brevo) não mudam. O repositório é **público**. Nunca colocar segredo neste repositório.

## Regras fixas
- **Logo não muda:** emoji 👋 animado + "Acen" + "ou" em laranja (#FF6B3D), fonte Poppins 800. Favicon é o 👋.
- **Rodapé:** "Acenou · Arthur Ramos · CNPJ 49.004.678/0001-31". Nunca o nome completo do titular.
- **Nada vai para o ar sem aprovação:** push = site no ar. Mostre prévia ou print e espere o "pode".
- **Mudança grande (visual, estrutura, seção nova):** primeiro um plano curto para aprovação, depois o código.
- **Visual:** sem degradês, sem animação de rolagem. A estrutura e os textos atuais foram aprovados; não reescreva sem pedido.
- **Ordem dos serviços (sempre):** chatbot, site, Google Meu Negócio, manutenção. Chatbot no WhatsApp ou Instagram, mesmo preço; o segundo canal é + R$79/mês e + R$97 de instalação ($49/mês e $97 no inglês). Lembrete na véspera só pelo WhatsApp (deixar claro).
- **Duas línguas:** toda mudança de texto ou estrutura vale para `index.html` e `en/index.html`. Preços (iguais aos do `index.html`; mudou lá, muda aqui): Brasil: Chatbot + Google Meu Negócio R$597 + R$179/mês · Site + Chatbot + Google Meu Negócio R$697 + R$179/mês · Site institucional R$297 (pagamento único) · Só o Chatbot R$497 + R$149/mês · Google Meu Negócio R$197 (pagamento único) · Manutenção do site R$49/mês. Inglês em dólar: $897 + $119/mês · $997 + $119/mês · $497 · $697 + $99/mês · $297 · $50/mês.
- **WhatsApp da Acenou:** 5511994111001 (constante `WHATSAPP` no topo do HTML).
- Prometa só o que existe: nada de depoimentos, números ou clientes inventados.

## Blog (`/blog/`)
- Artigos em `_artigos/*.html` (cabeçalho entre `---`: titulo, descricao, data, slug, imagem, imagem_alt, credito; opcional atualizado, rascunho). `node gerar-blog.js` gera `blog/` e o `sitemap.xml`; `node gerar-blog.js --previa <pasta>` gera uma prévia com os agendados, fora do site.
- Artigo com data no futuro fica na fila e é publicado sozinho na terça às 9h pelo GitHub Actions (`.github/workflows/publicar-blog.yml`). Só entra na fila o que a dona aprovou.
- Ritmo: 1 artigo por semana, às terças. A pauta e o lembrete de segunda ficam no repositório do bot (`deploy/pauta-blog.json`, `lembrete-blog.js`).
- Conteúdo útil de verdade, sem cliente, depoimento ou número inventado; preços só os oficiais acima; chatbot primeiro. Fotos CC0 com crédito embaixo (Openverse/StockSnap), comprimidas (até ~120 KB).
