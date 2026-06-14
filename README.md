# Portfolio Editor - Site Profissional para Visto Nômade Digital

Um portfolio **multilíngue (PT/EN), responsivo e otimizado** para editora de vídeo/foto brasileira baseada em Portugal, aplicando para visto de nômade digital na Espanha.

## Estrutura do Projeto

```
portfolio-editor/
├── index.html          # Página principal (793 linhas, HTML semântico + acessível)
├── styles.css          # CSS (design system, dark/light mode, responsivo)
├── script.js           # JS vanilla (i18n, form, filter, animações)
├── privacy.html        # Política de Privacidade (LGPD/GDPR)
├── terms.html          # Termos de Uso
├── cookies.html        # Política de Cookies
├── sitemap.xml         # Sitemap para SEO
├── robots.txt          # Regras para crawlers
├── Dockerfile          # Multi-stage build com minificação
├── nginx.conf          # Config otimizada (security headers, gzip, cache)
├── deploy-dokploy.sh   # Script de deploy para Dokploy VPS
├── README.md           # Este arquivo
└── assets/
    ├── favicon.svg     # Favicon vetorial
    └── og-cover.svg    # Open Graph image (1200x630)
```

## Personalização Necessária

### 1. Formulário de Contato (Netlify Forms)
O formulário está configurado com `data-netlify="true"`. Ao fazer deploy no Netlify:
1. Vá em Site Settings → Forms → Enable
2. O Netlify detecta o formulário automaticamente
3. Teste enviando uma mensagem

### 2. Imagens
As imagens do portfólio e perfil usam **picsum.photos** como placeholder temporário. Substitua por imagens reais:
- `assets/portfolio/` — thumbnails 800x450px (WebP < 50KB)
- `assets/profile.jpg` — foto profissional 400x500px

### 3. Redes Sociais
Atualize os links no `index.html` com seus perfis reais:
- LinkedIn, Instagram, Vimeo (atualmente: `rayanaoliveira`)
- WhatsApp: `+351 965563654`
- Email: `mannofama@gmail.com`

### 4. Calendly
Crie conta no Calendly com evento de 30min e atualize o link.

## Deploy

### Opção 1: Netlify (Recomendado)
```bash
git init && git add . && git commit -m "Initial portfolio"
git remote add origin https://github.com/SEU-USUARIO/portfolio-editor.git
git push -u origin main
# No Netlify: Import from Git → Deploy
```

### Opção 2: Docker
```bash
docker build -t portfolio-editor .
docker run -p 80:80 portfolio-editor
```

## Melhorias Implementadas

- [x] Placeholders substituídos (nome, email, CNPJ, domínio, cidade)
- [x] Imagens placeholder reais via picsum.photos (portfólio + perfil)
- [x] Video showcase no hero com overlay profissional
- [x] CSS `--color-bg-rgb` definido oficialmente (dark + light mode)
- [x] Links de legal pages corrigidos (#privacy → privacy.html)
- [x] Interpolação de `%s` implementada nas traduções
- [x] Sitemap XML e robots.txt adicionados
- [x] Páginas legais com placeholders substituídos
- [x] Dockerfile multi-stage com minificação (HTML/CSS/JS)
- [x] WhatsApp label corrigido (Portugal, não Brasil)
- [x] Formulário configurado para Netlify Forms
- [x] Script JS com `defer` nas páginas legais
