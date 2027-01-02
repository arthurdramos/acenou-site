// Gera o blog da Acenou a partir de _artigos/*.html (rode: node gerar-blog.js) e atualiza o sitemap.xml.
// Cada artigo: cabeçalho entre linhas "---" (titulo, descricao, data AAAA-MM-DD, slug, imagem, imagem_alt, credito, rascunho)
// e depois o corpo em HTML. Artigo com data no futuro ou "rascunho: sim" não entra.
// Saída: blog/index.html, blog/<slug>/index.html e sitemap.xml. A pasta _artigos não vai para o ar (o GitHub Pages ignora "_").
const fs = require('fs');
const path = require('path');
// Prévia com os agendados: node gerar-blog.js --previa <pasta>  (gera numa cópia; não mexe no site de verdade)
const iPrevia = process.argv.indexOf('--previa');
const PREVIA = iPrevia > 0 ? require('path').resolve(process.argv[iPrevia + 1] || 'previa-blog') : null;
const FONTE = __dirname;
const RAIZ = PREVIA || __dirname;
if (PREVIA) { const fs0 = require('fs'), p0 = require('path'); fs0.rmSync(PREVIA, { recursive: true, force: true }); fs0.mkdirSync(p0.join(PREVIA, 'blog'), { recursive: true }); fs0.copyFileSync(p0.join(FONTE, 'index.html'), p0.join(PREVIA, 'index.html')); fs0.copyFileSync(p0.join(FONTE, 'blog', 'blog.css'), p0.join(PREVIA, 'blog', 'blog.css')); fs0.cpSync(p0.join(FONTE, 'blog', 'img'), p0.join(PREVIA, 'blog', 'img'), { recursive: true }); }
const SITE = 'https://acenou.com.br';
const WHATSAPP = '5511994111001';
const hoje = new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const dataBR = (d) => { const [a, m, dia] = d.split('-').map(Number); return `${dia} de ${MESES[m - 1]} de ${a}`; };

function ler(arq) {
  const txt = fs.readFileSync(arq, 'utf8').replace(/\r\n/g, '\n');
  const m = txt.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${arq}: falta o cabeçalho entre ---`);
  const a = { corpo: m[2].trim() };
  for (const l of m[1].split('\n')) { const i = l.indexOf(':'); if (i > 0) a[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
  for (const c of ['titulo', 'descricao', 'data', 'slug']) if (!a[c]) throw new Error(`${arq}: falta "${c}"`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(a.data)) throw new Error(`${arq}: data deve ser AAAA-MM-DD`);
  if (!/^[a-z0-9-]+$/.test(a.slug)) throw new Error(`${arq}: slug só com letras minúsculas, números e hífen`);
  const palavras = a.corpo.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  a.minutos = Math.max(1, Math.round(palavras / 200));
  return a;
}

const ZAP_SVG = '<svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zM20.5 3.5C18.2 1.2 15.2 0 12 0 5.5 0 .2 5.3.2 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7c1.7.9 3.7 1.4 5.7 1.4 6.5 0 11.8-5.3 11.8-11.9 0-3.2-1.2-6.2-3.3-8.3z"/></svg>';
const zap = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

function pagina({ titulo, descricao, url, corpo, ld = '', og = '' }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:url" content="${url}">
${og}<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>👋</text></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/blog/blog.css">
${ld}</head>
<body>
<header>
  <div class="wrap nav">
    <a href="/" class="logo"><span class="mao">👋</span><span>Acen<b>ou</b></span></a>
    <nav class="menu">
      <a href="/#recursos">Recursos</a>
      <a href="/#precos">Preços</a>
      <a href="/blog/" class="on">Blog</a>
      <a href="/#contato">Contato</a>
    </nav>
    <div class="nav-dir">
    <a class="entrar" href="https://bot.acenou.com.br/meu-painel"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><span class="longo">Área do cliente</span><span class="curto">Entrar</span></a>
    <a class="btn btn-zap" href="${zap('Oi! Vim pelo blog da Acenou e quero saber mais.')}" target="_blank" rel="noopener">${ZAP_SVG}<span class="txt">Falar no WhatsApp</span></a>
    </div>
  </div>
</header>
${corpo}
<footer>
  <div class="wrap foot">
    <a href="/" class="logo"><span class="mao">👋</span><span>Acen<b>ou</b></span></a>
    <div>Acenou · Arthur Ramos · CNPJ 49.004.678/0001-31 · <a href="mailto:contato@acenou.com.br" style="text-decoration:underline">contato@acenou.com.br</a> · <a href="/privacidade.html" style="text-decoration:underline">Privacidade</a></div>
    <div><a href="https://www.instagram.com/acenou.brasil/" target="_blank" rel="noopener" style="font-weight:600">@acenou.brasil</a></div>
  </div>
</footer>
<a class="zap-flutuante" href="${zap('Oi! Vim pelo blog da Acenou.')}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">${ZAP_SVG}</a>
</body>
</html>
`;
}

const CHAMADA = `<div class="chamada">
  <h2>Quer ver um assistente desses funcionando?</h2>
  <p>Manda um oi no Direct do nosso Instagram: quem responde é a assistente da Acenou, do jeito que ela atenderia os seus clientes.</p>
  <div class="botoes">
    <a class="btn btn-zap" href="${zap('Oi! Li um artigo do blog da Acenou e quero saber mais.')}" target="_blank" rel="noopener">${ZAP_SVG}Falar no WhatsApp</a>
    <a class="btn btn-linha" href="https://ig.me/m/acenou.brasil" target="_blank" rel="noopener">Testar no Instagram</a>
  </div>
</div>`;

const dir = path.join(FONTE, '_artigos');
const todos = fs.readdirSync(dir).filter((f) => f.endsWith('.html')).map((f) => ler(path.join(dir, f)));
const slugs = new Set();
for (const a of todos) { if (slugs.has(a.slug)) throw new Error('slug repetido: ' + a.slug); slugs.add(a.slug); }
const prontos = todos.filter((a) => a.rascunho !== 'sim' && (PREVIA || a.data <= hoje)).sort((x, y) => y.data.localeCompare(x.data));

// limpa as páginas de artigos que saíram (só pastas geradas: as que têm index.html)
const blogDir = path.join(RAIZ, 'blog');
for (const d of fs.readdirSync(blogDir, { withFileTypes: true })) {
  if (d.isDirectory() && d.name !== 'img' && !prontos.some((a) => a.slug === d.name)) fs.rmSync(path.join(blogDir, d.name), { recursive: true });
}

for (const a of prontos) {
  const url = `${SITE}/blog/${a.slug}/`;
  const img = a.imagem ? `${SITE}/blog/img/${a.imagem}` : null;
  const ld = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: a.titulo, description: a.descricao, datePublished: a.data, dateModified: a.atualizado || a.data, inLanguage: 'pt-BR', mainEntityOfPage: url, ...(img ? { image: img } : {}), author: { '@type': 'Organization', name: 'Acenou', url: SITE }, publisher: { '@type': 'Organization', name: 'Acenou', url: SITE } })}</script>\n`;
  const og = `<meta property="og:type" content="article">\n${img ? `<meta property="og:image" content="${img}">\n` : ''}`;
  const corpo = `<main class="artigo">
  <a class="voltar" href="/blog/">← Blog da Acenou</a>
  <h1>${esc(a.titulo)}</h1>
  <div class="meta">${dataBR(a.data)} · ${a.minutos} min de leitura</div>
  ${a.imagem ? `<img class="capa" src="/blog/img/${esc(a.imagem)}" alt="${esc(a.imagem_alt || '')}" width="960" height="540">${a.credito ? `<div class="credito">${esc(a.credito)}</div>` : ''}` : ''}
  <div class="corpo">
${a.corpo}
  </div>
  ${CHAMADA}
</main>`;
  fs.mkdirSync(path.join(blogDir, a.slug), { recursive: true });
  fs.writeFileSync(path.join(blogDir, a.slug, 'index.html'), pagina({ titulo: `${a.titulo} · Acenou`, descricao: a.descricao, url, corpo, ld, og }));
}

const lista = prontos.map((a) => `    <a class="cartao" href="/blog/${a.slug}/">
      ${a.imagem ? `<img src="/blog/img/${esc(a.imagem)}" alt="${esc(a.imagem_alt || '')}" loading="lazy" width="960" height="540">` : ''}
      <div class="txt"><div class="meta">${dataBR(a.data)} · ${a.minutos} min</div><h2>${esc(a.titulo)}</h2><p>${esc(a.descricao)}</p></div>
    </a>`).join('\n');
fs.writeFileSync(path.join(blogDir, 'index.html'), pagina({
  titulo: 'Blog da Acenou · Atendimento, WhatsApp e Google para pequenos negócios',
  descricao: 'Dicas práticas para pequenos negócios atenderem melhor no WhatsApp e no Instagram e serem encontrados no Google.',
  url: `${SITE}/blog/`,
  corpo: `<main class="wrap">
  <div class="topo-blog"><h1>Blog da Acenou</h1><p>Dicas práticas para atender melhor no WhatsApp e no Instagram e ser encontrado no Google. Sem enrolação.</p></div>
  <div class="lista">
${lista || '    <p>Em breve.</p>'}
  </div>
</main>`,
}));

// sitemap: páginas fixas + blog
const url = (loc, lastmod, extra = '') => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n${extra}  </url>`;
const alt = `    <xhtml:link rel="alternate" hreflang="pt-BR" href="${SITE}/"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${SITE}/en/"/>\n`;
const ultimo = prontos[0]?.data || hoje;
fs.writeFileSync(path.join(RAIZ, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[url(`${SITE}/`, '2026-12-28', alt), url(`${SITE}/en/`, '2026-12-28', alt), url(`${SITE}/privacidade.html`, '2026-12-25'),
  url(`${SITE}/blog/`, ultimo), ...prontos.map((a) => url(`${SITE}/blog/${a.slug}/`, a.atualizado || a.data))].join('\n')}
</urlset>
`);
console.log(`blog gerado: ${prontos.length} artigo(s) no ar${todos.length > prontos.length ? `, ${todos.length - prontos.length} agendado(s)/rascunho(s)` : ''}`);
for (const a of todos) console.log(`  ${prontos.includes(a) ? '✓' : '·'} ${a.data} ${a.slug} (${a.minutos} min)`);
