# Site da Acenou (acenou.com.br)

Site estático de uma página, em português (`index.html`) e inglês (`en/index.html`), mais `privacidade.html`. Publicado pelo **GitHub Pages** a cada push na branch `main` do repositório `arthurdramos/acenou-site` (desde 24/12/2026; antes era Netlify, que ficou sem créditos). Domínio no arquivo `CNAME`; `_config.yml` tira o CLAUDE.md do ar. DNS na Hostinger: só os registros do site (A e www) apontam para o GitHub; os do e-mail (Brevo) não mudam. O repositório é **público**. Nunca colocar segredo neste repositório.

## Regras fixas
- **Logo não muda:** emoji 👋 animado + "Acen" + "ou" em laranja (#FF6B3D), fonte Poppins 800. Favicon é o 👋.
- **Rodapé:** "Acenou · Arthur Ramos · CNPJ 49.004.678/0001-31". Nunca o nome completo do titular.
- **Nada vai para o ar sem aprovação:** push = site no ar. Mostre prévia ou print e espere o "pode".
- **Mudança grande (visual, estrutura, seção nova):** primeiro um plano curto para aprovação, depois o código.
- **Visual:** sem degradês, sem animação de rolagem. A estrutura e os textos atuais foram aprovados; não reescreva sem pedido.
- **Só planos de chatbot no site (desde 28/12/2026):** site, Google Meu Negócio e manutenção continuam sendo vendidos, mas por fora: não anunciar aqui. Chatbot no WhatsApp ou Instagram, mesmo preço; o segundo canal é + R$79/mês em qualquer plano. Lembrete na véspera só pelo WhatsApp (deixar claro).
- **Planos (sem taxa de instalação, cobrança mensal):** Anual R$179/mês (contrato de 12 meses) · Semestral R$189/mês (6 meses) · Trimestral R$209/mês (3 meses). Não escrever "sem fidelidade" nem "cancele quando quiser". Mudou aqui, mude também na ficha da Ari (`bot/negocios/acenou.json`).
- **Duas línguas:** toda mudança de texto ou estrutura vale para `index.html` e `en/index.html`. Preços em inglês, em dólar (desde 28/12/2026): 12 meses $119/mês · 6 meses $125/mês · 3 meses $139/mês · segundo canal + $49/mês · sem taxa de instalação.
- **WhatsApp da Acenou:** 5511994111001 (constante `WHATSAPP` no topo do HTML).
- Prometa só o que existe: nada de depoimentos, números ou clientes inventados.

## Blog (`/blog/`)
- Artigos em `_artigos/*.html` (cabeçalho entre `---`: titulo, descricao, data, slug, imagem, imagem_alt, credito; opcional atualizado, rascunho). `node gerar-blog.js` gera `blog/` e o `sitemap.xml`; `node gerar-blog.js --previa <pasta>` gera uma prévia com os agendados, fora do site.
- Artigo com data no futuro fica na fila e é publicado sozinho na terça pelo GitHub Actions (9h17, com novas tentativas às 11h43, 15h23 e na quarta às 9h17) (`.github/workflows/publicar-blog.yml`). Só entra na fila o que a dona aprovou.
- Ritmo: 1 artigo por semana, às terças. A pauta e o lembrete de segunda ficam no repositório do bot (`deploy/pauta-blog.json`, `lembrete-blog.js`).
- Conteúdo útil de verdade, sem cliente, depoimento ou número inventado; preços só os oficiais acima; chatbot primeiro. Fotos CC0 com crédito embaixo (Openverse/StockSnap), comprimidas (até ~120 KB).
