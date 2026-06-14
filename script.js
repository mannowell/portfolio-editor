/* ==========================================================================
   PORTFOLIO - MAIN JAVASCRIPT
   Language switching, form handling, animations, portfolio filtering
   ========================================================================== */

(() => {
  'use strict';

  // ==========================================================================
  // STATE & CONFIG
  // ==========================================================================
  const state = {
    lang: 'pt',
    translations: {},
    portfolioFilter: 'all',
    formSubmitting: false
  };

  const SELECTORS = {
    langBtn: '[data-lang]',
    navToggle: '.nav-toggle',
    navLinks: '.nav-links',
    navLink: '.nav-link',
    filterBtn: '.filter-btn',
    portfolioItem: '.portfolio-item',
    contactForm: '#contact-form',
    formLang: '#form-lang',
    successMsg: '#contact-success',
    statNumber: '[data-count]',
    heroShowcase: '#hero-showcase',
    portfolioGrid: '.portfolio-grid'
  };

  // ==========================================================================
  // TRANSLATIONS (PT / EN)
  // ==========================================================================
  const translations = {
    pt: {
      // Navigation
      'nav.services': 'Serviços',
      'nav.portfolio': 'Portfólio',
      'nav.about': 'Sobre',
      'nav.testimonials': 'Depoimentos',
      'nav.contact': 'Vamos Conversar',

      // Hero
      'hero.badge': 'Disponível para projetos mundialmente · Baseada na Europa',
      'hero.title.line1': 'Transformo filmagens brutas',
      'hero.title.line2': 'em histórias que conectam',
      'hero.subtitle': 'Edição profissional de vídeo e foto para creators, marcas e educadores. Reels, YouTube, cursos online, conteúdo corporativo. Entrega rápida, comunicação clara, resultado que engaja.',
      'hero.stats.projects': 'Projetos Entregues',
      'hero.stats.clients': 'Clientes Recorrentes',
      'hero.stats.hours': 'Tempo Médio de Entrega (h)',
      'hero.stats.satisfaction': 'Satisfação',
      'hero.cta.primary': 'Solicitar Orçamento',
      'hero.cta.secondary': 'Ver Trabalhos',
      'hero.availability': '🟢 Agenda aberta para novos projetos · Resposta em < 24h · Fuso: CET (Europa)',
      'hero.showcase.text': 'Seu projeto aqui',
      'hero.showcase.hint': 'Clique para ver exemplos →',
      'hero.scroll': 'Explorar',

      // Services
      'services.title': 'Serviços & Pacotes',
      'services.subtitle': 'Escolha o formato ideal para seu projeto. Todos os pacotes incluem revisões, entrega em formatos otimizados e briefing estruturado.',
      'services.badge': 'Mais Procurado',

      'services.reels.title': 'Reels / Shorts / TikToks',
      'services.reels.desc': 'Vídeos verticais de alto engajamento: cortes dinâmicos, legendas animadas, transições, música sincronizada, hooks nos 3 primeiros segundos.',
      'services.reels.feat1': 'Até 60 segundos',
      'services.reels.feat2': 'Legendas automáticas + estilo',
      'services.reels.feat3': '3 variações de hook',
      'services.reels.feat4': 'Formatos: 9:16, 1:1, 4:5',
      'services.reels.unit': 'Avulso: <strong>€120</strong>/vídeo',
      'services.reels.pack': 'Pacote 8/mês: <strong>€800</strong> (€100 c/u)',
      'services.reels.cta': 'Pedir Orçamento',

      'services.youtube.title': 'Vídeos YouTube (5–15 min)',
      'services.youtube.desc': 'Edição completa: estrutura narrativa, B-roll, motion graphics, lower thirds, color grading, sound design, thumbnail otimizada.',
      'services.youtube.feat1': 'Estruturação de roteiro',
      'services.youtube.feat2': 'Motion graphics + lower thirds',
      'services.youtube.feat3': 'Color grading + sound design',
      'services.youtube.feat4': 'Thumbnail + timestamps',
      'services.youtube.unit': 'Avulso: <strong>€350</strong>/vídeo',
      'services.youtube.pack': 'Pacote 4/mês: <strong>€1.200</strong> (€300 c/u)',
      'services.youtube.cta': 'Pedir Orçamento',

      'services.courses.title': 'Cursos Online / Aulas',
      'services.courses.desc': 'Produção em lote: intro/outro padronizados, capítulos marcados, slides sincronizados, legendas multilínguas, plataforma-pronto (Hotmart, Kajabi, Udemy).',
      'services.courses.feat1': 'Template consistente por módulo',
      'services.courses.feat2': 'Legendas PT/EN/ES',
      'services.courses.feat3': 'Capítulos + marcadores',
      'services.courses.feat4': 'Export otimizado p/ LMS',
      'services.courses.unit': 'Módulo (5-8 aulas): <strong>€600</strong>',
      'services.courses.pack': 'Curso completo (20+ aulas): <strong>€2.200</strong>',
      'services.courses.cta': 'Pedir Orçamento',

      'services.brand.title': 'Conteúdo Corporativo / Marca',
      'services.brand.desc': 'Vídeos institucionais, cases, depoimentos, lançamentos, event recaps. Identidade visual respeitada, tom profissional, entrega em múltiplos formatos.',
      'services.brand.feat1': 'Brand guidelines aplicadas',
      'services.brand.feat2': 'Legendas bilíngues (PT/EN)',
      'services.brand.feat3': 'Versões: 15s, 30s, 60s, full',
      'services.brand.feat4': 'Licença música comercial inclusa',
      'services.brand.unit': 'Projeto: <strong>€800–1.500</strong>',
      'services.brand.retainer': 'Retainer mensal: <strong>€1.000</strong>/mês',
      'services.brand.cta': 'Pedir Orçamento',

      'services.photos.title': 'Edição de Fotos (Batch)',
      'services.photos.desc': 'Tratamento profissional: color correction, skin retouch, background cleanup, export multi-formato. Ideal para e-commerce, portraits, eventos, imobiliário.',
      'services.photos.feat1': '20–50 imagens/lote',
      'services.photos.feat2': 'Preset personalizado incluso',
      'services.photos.feat3': 'Entrega: JPG + WebP + RAW editado',
      'services.photos.feat4': 'Retoque avançado opcional',
      'services.photos.unit': 'Lote 20 imgs: <strong>€150</strong>',
      'services.photos.pack': 'Lote 50 imgs: <strong>€320</strong>',
      'services.photos.cta': 'Pedir Orçamento',

      'services.retainer.title': 'Retainer Mensal (Parceria)',
      'services.retainer.desc': 'Prioridade na agenda, taxa fixa, comunicação direta no Slack/WhatsApp, relatório mensal de performance. Ideal para creators e marcas com volume constante.',
      'services.retainer.feat1': '4–12 vídeos/mês (definido no contrato)',
      'services.retainer.feat2': '20% desconto vs. avulso',
      'services.retainer.feat3': 'Slot fixo na agenda',
      'services.retainer.feat4': 'Contrato 3–12 meses',
      'services.retainer.price': 'A partir de <strong>€600</strong>/mês',
      'services.retainer.cta': 'Conversar Sobre Parceria',

      // Portfolio
      'portfolio.title': 'Projetos Recentes',
      'portfolio.subtitle': 'Uma seleção de trabalhos entregues. <strong>NDA ativo na maioria dos clientes corporativos</strong> — casos detalhados sob solicitação.',
      'portfolio.filter.all': 'Todos',
      'portfolio.filter.reels': 'Reels/Shorts',
      'portfolio.filter.youtube': 'YouTube',
      'portfolio.filter.courses': 'Cursos',
      'portfolio.filter.brand': 'Corporativo',
      'portfolio.filter.photos': 'Fotos',
      'portfolio.view': 'Ver Detalhes',
      'portfolio.cat.reels': 'Reels',
      'portfolio.cat.youtube': 'YouTube',
      'portfolio.cat.courses': 'Curso',
      'portfolio.cat.brand': 'Corporativo',
      'portfolio.cat.photos': 'Fotos',
      'portfolio.client': 'Cliente: <span>%s</span>',
      'portfolio.meta.delivered': '%s entregues',
      'portfolio.meta.time': 'Entregue em %s',
      'portfolio.meta.result': '%s',
      'portfolio.cta.text': 'Quer ver cases completos com métricas?<br>Tenho dossiês detalhados (PDF) sob NDA para clientes sérios.',
      'portfolio.cta.btn': 'Solicitar Dossiê',

      // Process
      'process.title': 'Como Trabalhamos Juntos',
      'process.subtitle': 'Processo transparente, previsível e sem surpresas. Você sabe exatamente o que recebe e quando.',
      'process.step1.title': 'Briefing & Alinhamento',
      'process.step1.desc': 'Call de 15–30min (ou formulário detalhado). Entendo seu objetivo, público, referências, brand guidelines. Definimos escopo, prazo e formato de entrega.',
      'process.step2.title': 'Organização & Estrutura',
      'process.step2.desc': 'Você envia arquivos (WeTransfer/Drive/Dropbox). Eu organizo, faço o rough cut estrutural e envio para validação da narrativa antes de ir para acabamento.',
      'process.step3.title': 'Edição & Acabamento',
      'process.step3.desc': 'Color grading, sound design, motion graphics, legendas, efeitos. Entro no "flow" criativo aplicando minha assinatura visual ao seu conteúdo.',
      'process.step4.title': 'Revisão & Entrega',
      'process.step4.desc': 'Link de review (Frame.io/Vimeo Review). Até 2 rodadas de revisão inclusas. Entrega final em pastas organizadas: master, versões sociais, legendas .srt, assets.',

      // About
      'about.title': 'Olá, sou <span class="highlight">Rayana Oliveira</span>',
      'about.subtitle': 'Editora de vídeo e foto brasileira, vivendo na Europa, atendendo clientes globais.',
      'about.p1': 'Com <strong>3+ anos de experiência</strong> em edição para creators, marcas e infoprodutores, já entreguei <strong>50+ projetos</strong> para clientes nos EUA, Reino Unido, Alemanha, França, Holanda e Canadá.',
      'about.p2': 'Minha especialidade: <strong>transformar volume de conteúdo bruto em narrativas coesas</strong> que retêm atenção e convertem. Seja um Reels de 15 segundos ou um curso de 20 aulas, aplico a mesma rigorosa atenção a pacing, storytelling e identidade visual.',
      'about.p3': 'Trabalho 100% remoto, fuso CET (Europa), com comunicação em <strong>português, inglês e espanhol</strong>. Contratos claros, faturas profissionais (MEI Brasil), entrega via Drive/Frame.io.',
      'about.skills': 'Ferramentas & Habilidades',
      'about.education': 'Formação & Experiência Comprovada',
      'about.edu1.title': 'Bacharel em Comunicação / Audiovisual',
      'about.edu1.inst': 'Universidade Federal — Brasil',
      'about.edu2.title': 'Certificação DaVinci Resolve',
      'about.edu2.inst': 'Blackmagic Design — 2023',
      'about.edu3.title': '3+ anos freelancer full-time',
      'about.edu3.inst': 'Clients: EUA, UK, DE, FR, NL, CA, BR',
      'about.location': '📍 Base: Portugal / Europa (CET)',
      'about.availability': '🟢 Disponível para novos projetos',
      'about.visa': '🇪🇸 Visto Nômade Digital em processo',

      // Testimonials
      'testimonials.title': 'O que Dizem os Clientes',
      'testimonials.subtitle': 'Feedback real de projetos entregues. Nomes preservados por NDA — referências diretas disponíveis sob solicitação.',
      'testimonials.t1.text': '"Entrega impecável no prazo, comunicação proativa, entendeu exatamente o tom do meu canal. O retainer foi a melhor decisão de outsourcing que fiz este ano."',
      'testimonials.t1.name': 'James C. — Finance Creator (UK)',
      'testimonials.t1.role': 'Retainer 6 meses · 24 vídeos YouTube',
      'testimonials.t2.text': '"Precisava de 30 Reels em 2 semanas para lançamento. Ela entregou tudo com legendas em PT/EN/ES, hooks testados, thumbnail pack. Resultado: melhor mês de visualizações da história do perfil."',
      'testimonials.t2.name': 'Maria R. — Lifestyle Influencer (USA)',
      'testimonials.t2.role': 'Projeto avulso · 30 Reels + packs',
      'testimonials.t3.text': '"Profissionalismo nível enterprise. Contrato claro, faturas certinhas, relatório de performance mensal. Parece que tenho uma editora in-house, mas por fração do custo."',
      'testimonials.t3.name': 'Thomas K. — Founder SaaS (Netherlands)',
      'testimonials.t3.role': 'Retainer 12 meses · Vídeos corporativo + social',
      'testimonials.t4.text': '"O curso ficou lindo. Ela criou template consistente para 24 aulas, legendas trilíngues, capítulos marcados. Upload direto na Hotmart sem dor de cabeça. Lançamento fez 6 dígitos."',
      'testimonials.t4.name': 'Anna L. — Course Creator (Germany)',
      'testimonials.t4.role': 'Projeto único · Curso completo 24 aulas',

      // Contact
      'contact.title': 'Vamos Conversar?',
      'contact.subtitle': 'Me conta seu projeto. Respondo em <strong>menos de 24h</strong> com proposta personalizada, timeline e valor fechado.',
      'contact.email.label': 'Email',
      'contact.whatsapp.label': 'WhatsApp (Portugal)',
      'contact.call.label': 'Agendar Call (30 min)',
      'contact.call.value': 'Calendly · Grátis',
      'contact.legal.title': 'Para Fins de Visto / Compliance',
      'contact.legal.item1': '<strong>Estrutura jurídica:</strong> MEI Brasil (CNPJ ativo) — emissão de NFSe/Recibo profissional',
      'contact.legal.item2': '<strong>Contratos:</strong> Bilíngues (PT/EN), assinatura digital (DocuSign/ClickUp), cláusula trabalho remoto',
      'contact.legal.item3': '<strong>Faturas:</strong> Emitidas mensalmente, em EUR (câmbio BCE) ou BRL, com descrição detalhada',
      'contact.legal.item4': '<strong>Comprovantes:</strong> Extratos bancários (Wise/Remessa Online), contratos assinados, portfolio',
      'contact.legal.item5': '<strong>Idiomas contrato/fatura:</strong> Português, Inglês, Espanhol',

      // Form
      'form.name': 'Nome *',
      'form.email': 'Email *',
      'form.company': 'Empresa / Canal / Projeto',
      'form.service': 'Serviço de Interesse *',
      'form.service.select': 'Selecione...',
      'form.service.reels': 'Reels / Shorts / TikToks',
      'form.service.youtube': 'Vídeos YouTube (5–15 min)',
      'form.service.courses': 'Cursos Online / Aulas',
      'form.service.brand': 'Conteúdo Corporativo / Marca',
      'form.service.photos': 'Edição de Fotos (Batch)',
      'form.service.retainer': 'Retainer Mensal (Parceria)',
      'form.service.custom': 'Outro / Projeto Personalizado',
      'form.volume': 'Volume Estimado',
      'form.volume.select': 'Selecione...',
      'form.volume.1': '1 projeto pontual',
      'form.volume.2-4': '2–4 projetos/mês',
      'form.volume.5-8': '5–8 projetos/mês',
      'form.volume.9+': '9+ projetos/mês (retainer)',
      'form.volume.course': 'Curso completo (múltiplas aulas)',
      'form.timeline': 'Prazo Desejado',
      'form.timeline.select': 'Selecione...',
      'form.timeline.urgent': 'Urgente (esta semana)',
      'form.timeline.2weeks': '2 semanas',
      'form.timeline.month': '1 mês',
      'form.timeline.flexible': 'Flexível / Planejando',
      'form.timeline.recurring': 'Recorrente (mensal)',
      'form.message': 'Detalhes do Projeto *',
      'form.privacy': 'Li e concordo com o <a href="privacy.html" target="_blank">processamento de dados</a> para fins de orçamento *',
      'form.submit': 'Enviar Briefing',
      'form.note': 'Ou envie direto para <a href="mailto:mannofama@gmail.com">mannofama@gmail.com</a> — respondo em < 24h.',

      'form.success.title': 'Briefing Recebido!',
      'form.success.text': 'Vou analisar e te respondo em até 24h com proposta, timeline e valor. Se for urgente, me chama no WhatsApp.',

      // Footer
      'footer.tagline': 'Edição profissional de vídeo e foto para creators, marcas e educadores globais.',
      'footer.nav.services': 'Serviços',
      'footer.nav.reels': 'Reels / Shorts',
      'footer.nav.youtube': 'YouTube',
      'footer.nav.courses': 'Cursos Online',
      'footer.nav.brand': 'Corporativo',
      'footer.nav.photos': 'Fotos',
      'footer.nav.retainer': 'Retainer',
      'footer.nav.links': 'Links',
      'footer.nav.portfolio': 'Portfólio',
      'footer.nav.about': 'Sobre',
      'footer.nav.process': 'Processo',
      'footer.nav.testimonials': 'Depoimentos',
      'footer.nav.contact': 'Contato',
      'footer.nav.legal': 'Legal',
      'footer.nav.privacy': 'Privacidade',
      'footer.nav.terms': 'Termos',
      'footer.nav.cookies': 'Cookies',
      'footer.copyright': '© 2025 Rayana Oliveira — Todos os direitos reservados. Feito com dedicação para clientes globais.',
      'footer.visa': '🇧🇷 Brasileira · 🇵🇹 Residente Portugal · 🇪🇸 Visto Nômade Digital em processo — Disponível para contratos internacionais',

      // Accessibility
      'a11y.skip': 'Pular para conteúdo principal'
    },

    en: {
      // Navigation
      'nav.services': 'Services',
      'nav.portfolio': 'Portfolio',
      'nav.about': 'About',
      'nav.testimonials': 'Testimonials',
      'nav.contact': 'Let\'s Talk',

      // Hero
      'hero.badge': 'Available for global projects · Based in Europe',
      'hero.title.line1': 'I transform raw footage',
      'hero.title.line2': 'into stories that connect',
      'hero.subtitle': 'Professional video & photo editing for creators, brands & educators. Reels, YouTube, online courses, corporate content. Fast delivery, clear communication, results that engage.',
      'hero.stats.projects': 'Projects Delivered',
      'hero.stats.clients': 'Retainer Clients',
      'hero.stats.hours': 'Avg. Turnaround (hrs)',
      'hero.stats.satisfaction': 'Satisfaction',
      'hero.cta.primary': 'Get a Quote',
      'hero.cta.secondary': 'View Work',
      'hero.availability': '🟢 Open for new projects · Reply < 24h · Timezone: CET (Europe)',
      'hero.showcase.text': 'Your project here',
      'hero.showcase.hint': 'Click to see examples →',
      'hero.scroll': 'Explore',

      // Services
      'services.title': 'Services & Packages',
      'services.subtitle': 'Choose the format that fits your project. All packages include revisions, optimized deliveries, and structured briefing.',
      'services.badge': 'Most Popular',

      'services.reels.title': 'Reels / Shorts / TikToks',
      'services.reels.desc': 'High-engagement vertical videos: dynamic cuts, animated captions, transitions, synced music, hooks in first 3 seconds.',
      'services.reels.feat1': 'Up to 60 seconds',
      'services.reels.feat2': 'Auto-captions + styling',
      'services.reels.feat3': '3 hook variations',
      'services.reels.feat4': 'Formats: 9:16, 1:1, 4:5',
      'services.reels.unit': 'Single: <strong>€120</strong>/video',
      'services.reels.pack': 'Pack 8/mo: <strong>€800</strong> (€100 ea)',
      'services.reels.cta': 'Get Quote',

      'services.youtube.title': 'YouTube Videos (5–15 min)',
      'services.youtube.desc': 'Full edit: narrative structure, B-roll, motion graphics, lower thirds, color grading, sound design, optimized thumbnail.',
      'services.youtube.feat1': 'Script structure consulting',
      'services.youtube.feat2': 'Motion graphics + lower thirds',
      'services.youtube.feat3': 'Color grading + sound design',
      'services.youtube.feat4': 'Thumbnail + timestamps',
      'services.youtube.unit': 'Single: <strong>€350</strong>/video',
      'services.youtube.pack': 'Pack 4/mo: <strong>€1,200</strong> (€300 ea)',
      'services.youtube.cta': 'Get Quote',

      'services.courses.title': 'Online Courses / Lessons',
      'services.courses.desc': 'Batch production: standardized intros/outros, chapter markers, synced slides, multilingual subtitles, platform-ready (Hotmart, Kajabi, Udemy).',
      'services.courses.feat1': 'Consistent template per module',
      'services.courses.feat2': 'Subtitles PT/EN/ES',
      'services.courses.feat3': 'Chapters + markers',
      'services.courses.feat4': 'LMS-optimized export',
      'services.courses.unit': 'Module (5-8 lessons): <strong>€600</strong>',
      'services.courses.pack': 'Full course (20+ lessons): <strong>€2,200</strong>',
      'services.courses.cta': 'Get Quote',

      'services.brand.title': 'Corporate / Brand Content',
      'services.brand.desc': 'Institutional videos, case studies, testimonials, launches, event recaps. Brand identity respected, professional tone, multi-format delivery.',
      'services.brand.feat1': 'Brand guidelines applied',
      'services.brand.feat2': 'Bilingual subtitles (PT/EN)',
      'services.brand.feat3': 'Versions: 15s, 30s, 60s, full',
      'services.brand.feat4': 'Commercial music license included',
      'services.brand.unit': 'Project: <strong>€800–1,500</strong>',
      'services.brand.retainer': 'Monthly retainer: <strong>€1,000</strong>/mo',
      'services.brand.cta': 'Get Quote',

      'services.photos.title': 'Photo Editing (Batch)',
      'services.photos.desc': 'Pro retouching: color correction, skin retouch, background cleanup, multi-format export. Ideal for e-com, portraits, events, real estate.',
      'services.photos.feat1': '20–50 images/batch',
      'services.photos.feat2': 'Custom preset included',
      'services.photos.feat3': 'Delivery: JPG + WebP + edited RAW',
      'services.photos.feat4': 'Advanced retouch optional',
      'services.photos.unit': 'Batch 20: <strong>€150</strong>',
      'services.photos.pack': 'Batch 50: <strong>€320</strong>',
      'services.photos.cta': 'Get Quote',

      'services.retainer.title': 'Monthly Retainer (Partnership)',
      'services.retainer.desc': 'Priority scheduling, fixed rate, direct Slack/WhatsApp comms, monthly performance report. Ideal for creators & brands with consistent volume.',
      'services.retainer.feat1': '4–12 videos/mo (defined in contract)',
      'services.retainer.feat2': '20% discount vs. single',
      'services.retainer.feat3': 'Fixed agenda slot',
      'services.retainer.feat4': '3–12 month contract',
      'services.retainer.price': 'From <strong>€600</strong>/mo',
      'services.retainer.cta': 'Talk Partnership',

      // Portfolio
      'portfolio.title': 'Recent Projects',
      'portfolio.subtitle': 'A selection of delivered work. <strong>NDA active on most corporate clients</strong> — detailed cases on request.',
      'portfolio.filter.all': 'All',
      'portfolio.filter.reels': 'Reels/Shorts',
      'portfolio.filter.youtube': 'YouTube',
      'portfolio.filter.courses': 'Courses',
      'portfolio.filter.brand': 'Corporate',
      'portfolio.filter.photos': 'Photos',
      'portfolio.view': 'View Details',
      'portfolio.cat.reels': 'Reels',
      'portfolio.cat.youtube': 'YouTube',
      'portfolio.cat.courses': 'Course',
      'portfolio.cat.brand': 'Corporate',
      'portfolio.cat.photos': 'Photos',
      'portfolio.client': 'Client: <span>%s</span>',
      'portfolio.meta.delivered': '%s delivered',
      'portfolio.meta.time': 'Delivered in %s',
      'portfolio.meta.result': '%s',
      'portfolio.cta.text': 'Want full cases with metrics?<br>I have detailed dossiers (PDF) under NDA for serious clients.',
      'portfolio.cta.btn': 'Request Dossier',

      // Process
      'process.title': 'How We Work Together',
      'process.subtitle': 'Transparent, predictable process — no surprises. You know exactly what you get and when.',
      'process.step1.title': 'Briefing & Alignment',
      'process.step1.desc': '15–30min call (or detailed form). I understand your goals, audience, references, brand guidelines. We define scope, timeline, delivery format.',
      'process.step2.title': 'Organization & Structure',
      'process.step2.desc': 'You send files (WeTransfer/Drive/Dropbox). I organize, create structural rough cut, send for narrative validation before polishing.',
      'process.step3.title': 'Edit & Polish',
      'process.step3.desc': 'Color grading, sound design, motion graphics, captions, effects. I get in the creative flow applying my visual signature to your content.',
      'process.step4.title': 'Review & Delivery',
      'process.step4.desc': 'Review link (Frame.io/Vimeo Review). Up to 2 revision rounds included. Final delivery in organized folders: master, social versions, .srt subs, assets.',

      // About
      'about.title': 'Hi, I\'m <span class="highlight">Rayana Oliveira</span>',
      'about.subtitle': 'Brazilian video & photo editor, living in Europe, serving global clients.',
      'about.p1': 'With <strong>3+ years experience</strong> editing for creators, brands & infoproducers, I\'ve delivered <strong>50+ projects</strong> for clients in the US, UK, Germany, France, Netherlands, and Canada.',
      'about.p2': 'My specialty: <strong>turning raw content volume into cohesive narratives</strong> that retain attention and convert. Whether a 15-sec Reels or a 20-lesson course, I apply the same rigorous attention to pacing, storytelling, and visual identity.',
      'about.p3': '100% remote, CET timezone (Europe), communication in <strong>Portuguese, English & Spanish</strong>. Clear contracts, pro invoices (Brazil MEI), delivery via Drive/Frame.io.',
      'about.skills': 'Tools & Skills',
      'about.education': 'Education & Proven Experience',
      'about.edu1.title': 'Bachelor in Communication / Audiovisual',
      'about.edu1.inst': 'Federal University — Brazil',
      'about.edu2.title': 'DaVinci Resolve Certification',
      'about.edu2.inst': 'Blackmagic Design — 2023',
      'about.edu3.title': '3+ years full-time freelancer',
      'about.edu3.inst': 'Clients: US, UK, DE, FR, NL, CA, BR',
      'about.location': '📍 Based: Portugal / Europe (CET)',
      'about.availability': '🟢 Available for new projects',
      'about.visa': '🇪🇸 Digital Nomad Visa in process',

      // Testimonials
      'testimonials.title': 'What Clients Say',
      'testimonials.subtitle': 'Real feedback from delivered projects. Names withheld per NDA — direct references available on request.',
      'testimonials.t1.text': '"Flawless on-time delivery, proactive communication, nailed the exact tone of my channel. The retainer was the best outsourcing decision I made this year."',
      'testimonials.t1.name': 'James C. — Finance Creator (UK)',
      'testimonials.t1.role': '6-mo retainer · 24 YouTube videos',
      'testimonials.t2.text': '"Needed 30 Reels in 2 weeks for launch. She delivered all with PT/EN/ES captions, tested hooks, thumbnail pack. Result: best month of views in profile history."',
      'testimonials.t2.name': 'Maria R. — Lifestyle Influencer (USA)',
      'testimonials.t2.role': 'One-off project · 30 Reels + packs',
      'testimonials.t3.text': '"Enterprise-level professionalism. Clear contracts, proper invoices, monthly performance reports. Feels like an in-house editor at fraction of cost."',
      'testimonials.t3.name': 'Thomas K. — Founder SaaS (Netherlands)',
      'testimonials.t3.role': '12-mo retainer · Corporate + social videos',
      'testimonials.t4.text': '"Course looks beautiful. She built consistent template for 24 lessons, trilingual subs, chapter markers. Direct upload to Hotmart, zero hassle. Launch hit 6 figures."',
      'testimonials.t4.name': 'Anna L. — Course Creator (Germany)',
      'testimonials.t4.role': 'Single project · Full 24-lesson course',

      // Contact
      'contact.title': 'Let\'s Talk?',
      'contact.subtitle': 'Tell me your project. I\'ll reply in <strong>under 24h</strong> with custom proposal, timeline & fixed price.',
      'contact.email.label': 'Email',
      'contact.whatsapp.label': 'WhatsApp (Portugal)',
      'contact.call.label': 'Book Call (30 min)',
      'contact.call.value': 'Calendly · Free',
      'contact.legal.title': 'For Visa / Compliance Purposes',
      'contact.legal.item1': '<strong>Legal structure:</strong> Brazil MEI (active CNPJ) — professional NFSe/Receipt issuance',
      'contact.legal.item2': '<strong>Contracts:</strong> Bilingual (PT/EN), digital signature (DocuSign/ClickUp), remote work clause',
      'contact.legal.item3': '<strong>Invoices:</strong> Monthly, in EUR (ECB rate) or BRL, detailed description',
      'contact.legal.item4': '<strong>Proof:</strong> Bank statements (Wise/Remessa Online), signed contracts, portfolio',
      'contact.legal.item5': '<strong>Contract/invoice languages:</strong> Portuguese, English, Spanish',

      // Form
      'form.name': 'Name *',
      'form.email': 'Email *',
      'form.company': 'Company / Channel / Project',
      'form.service': 'Service of Interest *',
      'form.service.select': 'Select...',
      'form.service.reels': 'Reels / Shorts / TikToks',
      'form.service.youtube': 'YouTube Videos (5–15 min)',
      'form.service.courses': 'Online Courses / Lessons',
      'form.service.brand': 'Corporate / Brand Content',
      'form.service.photos': 'Photo Editing (Batch)',
      'form.service.retainer': 'Monthly Retainer (Partnership)',
      'form.service.custom': 'Other / Custom Project',
      'form.volume': 'Estimated Volume',
      'form.volume.select': 'Select...',
      'form.volume.1': '1 one-off project',
      'form.volume.2-4': '2–4 projects/mo',
      'form.volume.5-8': '5–8 projects/mo',
      'form.volume.9+': '9+ projects/mo (retainer)',
      'form.volume.course': 'Full course (multiple lessons)',
      'form.timeline': 'Desired Timeline',
      'form.timeline.select': 'Select...',
      'form.timeline.urgent': 'Urgent (this week)',
      'form.timeline.2weeks': '2 weeks',
      'form.timeline.month': '1 month',
      'form.timeline.flexible': 'Flexible / Planning',
      'form.timeline.recurring': 'Recurring (monthly)',
      'form.message': 'Project Details *',
      'form.privacy': 'I\'ve read and agree to <a href="privacy.html" target="_blank">data processing</a> for quoting purposes *',
      'form.submit': 'Send Briefing',
      'form.note': 'Or email directly to <a href="mailto:mannofama@gmail.com">mannofama@gmail.com</a> — reply in < 24h.',

      'form.success.title': 'Briefing Received!',
      'form.success.text': 'I\'ll review and get back in 24h with proposal, timeline & price. If urgent, ping me on WhatsApp.',

      // Footer
      'footer.tagline': 'Professional video & photo editing for creators, brands & educators worldwide.',
      'footer.nav.services': 'Services',
      'footer.nav.reels': 'Reels / Shorts',
      'footer.nav.youtube': 'YouTube',
      'footer.nav.courses': 'Online Courses',
      'footer.nav.brand': 'Corporate',
      'footer.nav.photos': 'Photos',
      'footer.nav.retainer': 'Retainer',
      'footer.nav.links': 'Links',
      'footer.nav.portfolio': 'Portfolio',
      'footer.nav.about': 'About',
      'footer.nav.process': 'Process',
      'footer.nav.testimonials': 'Testimonials',
      'footer.nav.contact': 'Contact',
      'footer.nav.legal': 'Legal',
      'footer.nav.privacy': 'Privacy',
      'footer.nav.terms': 'Terms',
      'footer.nav.cookies': 'Cookies',
      'footer.copyright': '© 2025 Rayana Oliveira — All rights reserved. Made with dedication for global clients.',
      'footer.visa': '🇧🇷 Brazilian · 🇵🇹 Portugal Resident · 🇪🇸 Digital Nomad Visa in process — Available for international contracts',

      // Accessibility
      'a11y.skip': 'Skip to main content'
    }
  };

  // ==========================================================================
  // UTILITY FUNCTIONS
  // ==========================================================================
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  // Translations are hardcoded constants, so innerHTML is safe here
  const setText = (el, text, ...args) => {
    if (el) {
      let html = text;
      if (args.length > 0) {
        args.forEach(arg => { html = html.replace(/%s/, arg); });
      }
      el.innerHTML = html;
    }
  };

  const animateCount = (el, target) => {
    const duration = 1500;
    const start = 0;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (target - start) * eased);
      el.textContent = current.toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // ==========================================================================
  // LANGUAGE SYSTEM
  // ==========================================================================
  function initLanguage() {
    const savedLang = localStorage.getItem('portfolio-lang') || 'pt';
    state.lang = savedLang;
    state.translations = translations[savedLang];
    applyTranslations();
    updateLangButtons();
    updateHtmlLang();
  }

  function applyTranslations() {
    const t = state.translations;
    $$('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) {
        const args = el.getAttribute('data-i18n-args');
        if (args) {
          setText(el, t[key], ...args.split('|'));
        } else {
          setText(el, t[key]);
        }
      }
    });

    // Placeholders
    $$('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (t[key]) el.placeholder = t[key];
    });

    // Form hidden lang field
    const formLang = $(SELECTORS.formLang);
    if (formLang) formLang.value = state.lang;
  }

  function updateLangButtons() {
    $$(SELECTORS.langBtn).forEach(btn => {
      const lang = btn.getAttribute('data-lang');
      const isActive = lang === state.lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive);
    });
  }

  function updateHtmlLang() {
    document.documentElement.lang = state.lang === 'pt' ? 'pt-BR' : 'en';
    document.documentElement.setAttribute('data-lang', state.lang);
  }

  function switchLanguage(lang) {
    if (!translations[lang]) return;
    state.lang = lang;
    state.translations = translations[lang];
    localStorage.setItem('portfolio-lang', lang);
    applyTranslations();
    updateLangButtons();
    updateHtmlLang();
    animateStats();
  }

  // ==========================================================================
  // NAVIGATION
  // ==========================================================================
  function initNavigation() {
    const toggle = $(SELECTORS.navToggle);
    const links = $(SELECTORS.navLinks);

    if (toggle && links) {
      toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', !expanded);
        links.classList.toggle('open');
      });

      $$(SELECTORS.navLink, links).forEach(link => {
        link.addEventListener('click', () => {
          links.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });

      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && links.classList.contains('open')) {
          links.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          toggle.focus();
        }
      });
    }

    // Smooth scroll for anchor links
    $$('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', e => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;
        const target = $(targetId);
        if (target) {
          e.preventDefault();
          const headerHeight = $('.header').offsetHeight;
          const targetPos = target.getBoundingClientRect().top + window.scrollY - headerHeight;
          window.scrollTo({ top: targetPos, behavior: 'smooth' });
          target.focus({ preventScroll: true });
        }
      });
    });
  }

  // ==========================================================================
  // PORTFOLIO FILTER
  // ==========================================================================
  function initPortfolioFilter() {
    $$(SELECTORS.filterBtn).forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        state.portfolioFilter = filter;

        // Update buttons
        $$(SELECTORS.filterBtn).forEach(b => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', b === btn);
        });

        // Filter items
        $$(SELECTORS.portfolioItem).forEach(item => {
          const categories = item.getAttribute('data-category') || '';
          const show = filter === 'all' || categories.includes(filter);
          item.style.display = show ? '' : 'none';
          item.setAttribute('aria-hidden', !show);
        });
      });
    });
  }

  // ==========================================================================
  // STATS ANIMATION
  // ==========================================================================
  function animateStats() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.getAttribute('data-count'), 10);
          if (!isNaN(target)) animateCount(entry.target, target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    $$(SELECTORS.statNumber).forEach(el => observer.observe(el));
  }

  // ==========================================================================
  // SCROLL REVEAL
  // ==========================================================================
  function initScrollReveal() {
    const revealElements = $$(
      '.service-card, .portfolio-item, .process-step, .testimonial-card, ' +
      '.about-visual, .about-content > *, .contact-info, .contact-form'
    );

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px' });

    revealElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  }

  // ==========================================================================
  // CONTACT FORM
  // ==========================================================================
  function initContactForm() {
    const form = $(SELECTORS.contactForm);
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.formSubmitting) return;

      const submitBtn = form.querySelector('button[type="submit"]');
      const formData = new FormData(form);

      // Update lang field
      formData.set('_language', state.lang);

      state.formSubmitting = true;
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          form.classList.add('hidden');
          $(SELECTORS.successMsg)?.classList.remove('hidden');
          form.reset();
        } else {
          throw new Error('Form submission failed');
        }
      } catch (err) {
        console.error('Form error:', err);
        alert(state.lang === 'pt'
          ? 'Erro ao enviar. Tente novamente ou envie email direto.'
          : 'Error sending. Please try again or email directly.');
      } finally {
        state.formSubmitting = false;
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
      }
    });
  }

  // ==========================================================================
  // HERO SHOWCASE CLICK
  // ==========================================================================
  function initHeroShowcase() {
    const showcase = $(SELECTORS.heroShowcase);
    if (showcase) {
      showcase.addEventListener('click', () => {
        const portfolio = $('#portfolio');
        if (portfolio) {
          portfolio.scrollIntoView({ behavior: 'smooth' });
          portfolio.focus({ preventScroll: true });
        }
      });
      showcase.style.cursor = 'pointer';
    }
  }

  // ==========================================================================
  // INITIALIZE ALL
  // ==========================================================================
  function init() {
    initLanguage();
    initNavigation();
    initPortfolioFilter();
    initContactForm();
    initHeroShowcase();
    animateStats();
    initScrollReveal();

    // Language switcher
    $$(SELECTORS.langBtn).forEach(btn => {
      btn.addEventListener('click', () => switchLanguage(btn.getAttribute('data-lang')));
    });

    // Keyboard support for language buttons
    $$(SELECTORS.langBtn).forEach(btn => {
      btn.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          btn.click();
        }
      });
    });
  }

  // DOM Ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();