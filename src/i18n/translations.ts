export type Lang = 'en' | 'pt';

// Developer experience counted from March 2024, so the intro never goes stale
const developerSince = { year: 2024, month: 2 }; // month is zero-based
const now = new Date();
const monthsAsDeveloper =
  (now.getFullYear() - developerSince.year) * 12 + now.getMonth() - developerSince.month;

// Past 6 extra months it rounds up: 2y7m to 3y0m is "3", 3y1m to 3y6m is "more than 3"
const experienceYears = (moreThan: string) => {
  const years = Math.floor(monthsAsDeveloper / 12);
  const extraMonths = monthsAsDeveloper % 12;
  if (extraMonths === 0) return `${years}`;
  return extraMonths > 6 ? `${years + 1}` : `${moreThan} ${years}`;
};

export const translations = {
  en: {
    langSwitchTo: 'PT',
    cvDownload: 'Download CV',
    copyEmail: 'Copy email',
    emailCopied: 'Email copied',
    nav: { back: 'Back to home' },
    links: {
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      courses: 'Education',
      contact: 'Contact',
    },
    home: {
      greeting: 'Welcome.',
      role: 'Full Stack .NET Developer',
      intro1:
        `My name is Matheus Alexandre, a full stack developer based in Brazil. For ${experienceYears('more than')} years I've built modern, high-performance applications with C#, .NET, SQL Server, React and Blazor.`,
      intro2:
        "I'm passionate about clean architecture, performant systems and well-crafted, intuitive user experiences.",
      projectsTitle: 'Projects',
      exploreTitle: 'Explore',
      stackTitle: 'Core stack',
      otherStackTitle: 'Also work with',
      scroll: 'Scroll',
    },
    about: {
      title: 'About',
      heading: 'Full Stack .NET Developer',
      body1:
        'I joined IT in 2022, working with computer networks, and studied programming until I became a developer in 2024. I found out I enjoy exactly the hard part: tracking down the root cause of a bug, understanding a business rule in depth and turning a slow routine into an instant one.',
      body2:
        "I feel at home in the .NET ecosystem — C#, ASP.NET, Entity Framework and NHibernate — and in relational databases, especially SQL Server: data modeling, stored procedures, query tuning and diagnosing concurrency issues. Today I bring that foundation to modern projects with .NET 10, Blazor and PostgreSQL, and I also take care of shipping and running them: Docker, Cloudflare, monitoring and security.",
    },
    skills: {
      title: 'Skills',
      subtitle: 'What I use to build, ship and keep systems running.',
      groups: [
        {
          title: 'Backend',
          items: ['C#', '.NET / ASP.NET Core Web API', 'Entity Framework Core', 'NHibernate', 'Dapper', 'SignalR (real time)', 'Background jobs (outbox pattern)'],
        },
        {
          title: 'Frontend',
          items: ['Blazor WebAssembly', 'MudBlazor', 'React', 'TypeScript', 'Tailwind CSS'],
        },
        {
          title: 'Databases',
          items: ['SQL Server (T-SQL, stored procedures, query tuning)', 'PostgreSQL', 'Supabase', 'Data modeling', 'Concurrency and locking', 'Automated database tests (PostgreSQL in Docker)'],
        },
        {
          title: 'Cloud & DevOps',
          items: ['Docker', 'Cloudflare (DNS, Pages, HTTPS)', 'Render', 'Azure', 'Automated deployments', 'Git & GitHub (branch → QA → production)', 'Uptime monitoring (UptimeRobot)', 'Infrastructure as code (Render Blueprint)'],
        },
        {
          title: 'Security',
          items: ['Row-Level Security (multi-tenant)', 'JWT authentication', 'Rate limiting & CORS', 'Security headers (HSTS, CSP)', 'Secrets management', 'LGPD-oriented design', 'Internal penetration testing', 'Least-privilege database roles', 'Rate limiting by real client IP behind a proxy'],
        },
        {
          title: 'Quality & more',
          items: ['Unit testing (xUnit)', 'Root cause analysis', 'Performance tuning', '.NET MAUI', 'Java', 'Integration testing (ASP.NET Core)'],
        },
      ],
    },
    experience: {
      title: 'Experience',
      role: 'Full Stack Developer',
      company: 'Titaniumfix',
      period: 'Mar 2024 — Present',
      previous: {
        role: 'IT Assistant',
        period: 'Mar 2022 — Mar 2024',
        summary: 'I worked with computer networks and studied programming in parallel, which led to the developer role.',
      },
      location: 'On-site',
      summary:
        "I develop and maintain the company's internal systems: an ERP covering the full commercial cycle (orders, inventory, finance and billing) and an integrated fiscal and financial platform for e-invoicing (NF-e), bank slips and receivables.",
      blocks: [
        {
          title: "C# and .NET",
          areas: [
            {
              title: "Architecture and layers",
              items: ["End-to-end features across layers (entity, DAL, validation and UI)", "Fluent mapping (NHibernate)", "Design patterns (generic CRUD, Singleton, Factory)", "Role-based business rules", "REST API integration", "Legacy modernization (COM)"],
            },
            {
              title: "NHibernate and data access",
              items: ["Session lifecycle", "ORM vs. procedure conflicts", "Procedures outside the ORM transaction", "CommandTimeout and retried operations"],
            },
            {
              title: "UI (Web Forms)",
              items: ["ASP.NET Web Forms and user controls", "DevExpress components", "JavaScript and CSS", "Responsive layout", "Input masks (DevExpress and AjaxControlToolkit)"],
            },
            {
              title: "Reports (DevExpress XtraReports)",
              items: ["Subreports (DataSource and DataMember)", "Legacy report migration", "Parameters, sorting and export"],
            },
            {
              title: "Errors and troubleshooting",
              items: ["Global exception handling (Global.asax)", "Trace listeners", "Database errors surfaced to users", "Browser debugging (JavaScript)", "Code review"],
            },
            {
              title: "Fiscal rules and validation",
              items: ["Alphanumeric CNPJ (validation, masking and storage)", "NF-e (e-invoicing)", "Brazilian Tax Reform", "UDI-DI traceability"],
            },
            {
              title: "Process and security",
              items: ["Git branch per task", "Review before merge", "Build and test before commit", "Per-environment configuration", "Security review (credentials, encryption, SQL injection)"],
            },
          ],
        },
        {
          title: "SQL Server",
          areas: [
            {
              title: "Safe changes in production",
              items: ["Transactions checked before COMMIT", "Optimistic concurrency control", "Audit trail", "Procedure rollback", "Least privilege"],
            },
            {
              title: "Performance",
              items: ["Set-based operations (MERGE … OUTPUT)", "Replacing cursors", "Parameter sniffing and OPTION (RECOMPILE)", "Procedure rewrites", "Temp tables and table variables", "Database-side paging"],
            },
            {
              title: "Business rules in the database",
              items: ["Triggers", "Database-generated data", "Rules in configuration and workflow tables"],
            },
            {
              title: "Troubleshooting",
              items: ["Schema reverse engineering", "Catalog views (sys.*, OBJECT_DEFINITION)", "Cross-database queries", "Locking and concurrency (sp_getapplock)", "Data quality"],
            },
            {
              title: "Queries and reports",
              items: ["Conditional aggregation (SUM(CASE…))", "Data cleaning (TRY_CAST)", "Multiple result sets (DevExpress)"],
            },
          ],
        },
      ],
      stackTitle: 'Stack at Titaniumfix',
    },
    projects: {
      title: 'Projects',
      subtitle: 'A selection of things I have built.',
      statusDone: 'Completed',
      statusInProgress: 'In progress',
      code: 'Code',
      access: 'Visit',
      highlightsLabel: 'Highlights',
      vieiraAi: {
        name: 'Vieira AI — Clinic Scheduling',
        category: 'SaaS',
        desc: 'Online scheduling platform for clinics, with a management dashboard for staff and a portal where patients book appointments. The staging environment is live, with a custom domain and automated deployments.',
        highlights: [
          'Clinic dashboard and patient portal in Blazor WebAssembly, backed by a .NET 10 API and PostgreSQL',
          'No double booking: the database itself rejects overlapping appointments, even under simultaneous requests',
          "Each clinic's data isolated in two layers (API and Row-Level Security), with role-based access designed around Brazil's data protection law (LGPD)",
          'Security tested in practice: an internal penetration test with 78 simulated attacks, all blocked after the fixes',
          'Shipped with Docker (non-root image), Render and Cloudflare Pages, with separate staging and production environments and automated deployments on every commit',
          'Hardened infrastructure: DNS and HTTPS on Cloudflare, HSTS, security headers on the API (CSP, nosniff) and 24/7 uptime monitoring with e-mail alerts (UptimeRobot)',
        ],
      },
      dima: {
        name: 'Dima — Personal Finance',
        category: 'Finance',
        desc: 'A full stack personal finance app to track income and expenses, visualize spending and unlock premium features. Based on the Full Stack .NET course by balta.io.',
        highlights: [
          'Income & expense tracking organized by custom categories',
          'Interactive dashboard with monthly charts (income vs. expenses, by category)',
          'Premium plan with real Stripe payment integration',
          'Android app in .NET MAUI Blazor Hybrid, sharing the core library with the web version',
          'Full stack: Blazor WebAssembly SPA + .NET 8 API + EF Core + SQL Server',
        ],
      },
      alvorada: {
        name: "Alvorada Coffee — Café Website",
        category: "Web",
        desc: "Concept website for a fictional specialty coffee shop, with a scroll-driven opening, a filterable menu and table booking. Live on Cloudflare Pages.",
        highlights: [
          "Cinematic opening: the video becomes a sequence of frames drawn on canvas as you scroll, with separate desktop and mobile versions",
          "Menu filtered by category and a booking form with email delivery and a WhatsApp shortcut (demo mode)",
          "Performance: the animation only runs when needed, WebP images, long-lived caching, and support for reduced-motion settings",
          "Media pipeline in Node.js (FFmpeg and Sharp) that extracts and optimizes the video frames; photos generated with AI",
          "Back end built with .NET 10, EF Core and PostgreSQL: menu, bookings with opening-hours rules, and an admin area; deployment is the next step",
        ],
      },
      pizza1000: {
        name: "Pizza 1000 — Pizzeria Website and Bookings",
        category: "Web",
        desc: "Full stack project for a fictional pizzeria, with a menu, table booking on a floor map and an admin panel with login.",
        highlights: [
          "Menu with search, category filter and price by size",
          "No double booking: a unique index in the database rejects the second request, tested with eight simultaneous requests",
          "Admin panel with login to manage pizzas and photos and to look up and cancel bookings",
          "Uploads checked by file content, not by extension, and a request limit per IP",
          "35 automated tests (xUnit) covering the business rules and the full API, run on GitHub Actions",
        ],
      },
      vieira: {
        name: 'Vieira Solutions',
        category: 'Web',
        desc: 'Institutional site & landing page for a digital agency, live in production.',
        highlights: [
          'Contact form that stores leads in the database',
          'Automated notification and auto-reply e-mails (MailKit)',
          'Direct WhatsApp redirect for fast lead contact',
          'Hosted on Cloudflare Pages with a custom domain, enforced HTTPS and HSTS',
          'Full stack: Blazor WebAssembly + .NET 10 API + EF Core + SQL Server',
        ],
      },
    },
    courses: {
      title: 'Education & Certificates',
      subtitle: 'Always learning and keeping up with new technologies.',
      viewCertificate: 'View certificate',
      viewDiploma: 'View diploma',
      educationTitle: 'Education',
      postgrad: {
        title: 'Postgraduate Specialization in Database Administration',
        school: 'Estácio',
        year: '2026 — 2027',
        note: 'In progress · completion in September 2027',
      },
      degree: {
        title: 'Technologist Degree in Systems Analysis and Development',
        school: 'Universidade Paulista (UNIP)',
        year: '2024',
        note: 'Undergraduate degree',
      },
      certificatesTitle: 'Certificates',
      items: {
        1: {
          title: 'Blazor WebAssembly Fundamentals',
          desc: 'Building rich, interactive Single Page Applications with C# and WebAssembly.',
        },
        2: {
          title: '.NET Developer Fundamentals',
          desc: 'The .NET platform from the ground up: runtime, SDK, CLI and project structure.',
        },
        3: {
          title: 'ASP.NET 6 Fundamentals',
          desc: 'Core concepts in ASP.NET 6 for modern APIs and microservice-based applications.',
        },
        4: {
          title: 'C# Fundamentals',
          desc: 'Core C# language features: types, control flow and object-oriented programming.',
        },
        5: {
          title: 'Entity Framework Fundamentals',
          desc: 'Object-relational mapping with Entity Framework Core for efficient data access.',
        },
        6: {
          title: 'Data Access with .NET, C#, Dapper and SQL Server',
          desc: 'Performance-focused data access techniques using Dapper together with SQL Server.',
        },
      },
    },
    contact: {
      title: "Let's talk",
      subtitle: "I'm always open to new opportunities and interesting challenges.",
      infoHeading: 'Get in touch',
      emailLabel: 'Email',
      locationLabel: 'Location',
      locationValue: 'Brazil — Remote',
      availabilityLabel: 'Availability',
      availabilityValue: 'Mon–Fri, 9am–6pm',
      socialHeading: 'Social',
      formHeading: 'Send a message',
      nameLabel: 'Name',
      namePlaceholder: 'Your full name',
      countryLabel: 'Country',
      countrySearch: 'Search country...',
      phoneLabel: 'Phone',
      phonePlaceholder: 'Number',
      emailPlaceholder: 'you@email.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about your project or idea...',
      submit: 'Send message',
      sending: 'Sending...',
      toastTitle: 'Message sent!',
      toastDesc: "Thanks for reaching out — I'll get back to you soon.",
      toastErrorTitle: 'Something went wrong',
      toastErrorDesc: 'Could not send your message. Please try again or email me directly.',
    },
    footer: { rights: 'All rights reserved.' },
  },

  pt: {
    langSwitchTo: 'EN',
    cvDownload: 'Baixar currículo',
    copyEmail: 'Copiar e-mail',
    emailCopied: 'E-mail copiado',
    nav: { back: 'Voltar ao início' },
    links: {
      about: 'Sobre',
      skills: 'Competências',
      experience: 'Experiência',
      projects: 'Projetos',
      courses: 'Formação',
      contact: 'Contato',
    },
    home: {
      greeting: 'Olá.',
      role: 'Desenvolvedor Full Stack .NET',
      intro1:
        `Meu nome é Matheus Alexandre, desenvolvedor full stack baseado no Brasil. Há ${experienceYears('mais de')} anos construo aplicações modernas e performáticas com C#, .NET, SQL Server, React e Blazor.`,
      intro2:
        'Sou apaixonado por arquitetura limpa, sistemas performáticos e experiências de usuário bem construídas e intuitivas.',
      projectsTitle: 'Projetos',
      exploreTitle: 'Explore',
      stackTitle: 'Stack principal',
      otherStackTitle: 'Também trabalho com',
      scroll: 'Role',
    },
    about: {
      title: 'Sobre',
      heading: 'Desenvolvedor Full Stack .NET',
      body1:
        'Entrei na área de TI em 2022, trabalhando com redes de computadores, e estudei programação até me tornar desenvolvedor em 2024. Descobri que gosto justamente da parte difícil: investigar a causa de um bug, entender a fundo uma regra de negócio e transformar uma rotina lenta em instantânea.',
      body2:
        'Me sinto em casa no ecossistema .NET — C#, ASP.NET, Entity Framework e NHibernate — e em bancos de dados relacionais, especialmente SQL Server: modelagem, stored procedures, otimização de consultas e diagnóstico de problemas de concorrência. Hoje levo essa base para projetos modernos com .NET 10, Blazor e PostgreSQL, cuidando também da publicação e da operação: Docker, Cloudflare, monitoramento e segurança.',
    },
    skills: {
      title: 'Competências',
      subtitle: 'O que uso para construir, publicar e manter sistemas no ar.',
      groups: [
        {
          title: 'Backend',
          items: ['C#', '.NET / ASP.NET Core Web API', 'Entity Framework Core', 'NHibernate', 'Dapper', 'SignalR (tempo real)', 'Processos em segundo plano (padrão outbox)'],
        },
        {
          title: 'Frontend',
          items: ['Blazor WebAssembly', 'MudBlazor', 'React', 'TypeScript', 'Tailwind CSS'],
        },
        {
          title: 'Banco de dados',
          items: ['SQL Server (T-SQL, stored procedures, otimização)', 'PostgreSQL', 'Supabase', 'Modelagem de dados', 'Concorrência e travas', 'Testes automatizados de banco (PostgreSQL no Docker)'],
        },
        {
          title: 'Cloud & DevOps',
          items: ['Docker', 'Cloudflare (DNS, Pages, HTTPS)', 'Render', 'Azure', 'Deploy automático', 'Git & GitHub (branch → QA → produção)', 'Monitoramento (UptimeRobot)', 'Infraestrutura como código (Render Blueprint)'],
        },
        {
          title: 'Segurança',
          items: ['Row-Level Security (multi-tenant)', 'Autenticação JWT', 'Rate limiting e CORS', 'Cabeçalhos de segurança (HSTS, CSP)', 'Gestão de segredos', 'Projeto pensado para a LGPD', 'Teste de invasão interno', 'Usuário de banco com privilégio mínimo', 'Rate limiting pelo IP real atrás de proxy'],
        },
        {
          title: 'Qualidade e outras',
          items: ['Testes de unidade (xUnit)', 'Análise de causa raiz', 'Otimização de performance', '.NET MAUI', 'Java', 'Testes de integração (ASP.NET Core)'],
        },
      ],
    },
    experience: {
      title: 'Experiência',
      role: 'Desenvolvedor Full Stack',
      company: 'Titaniumfix',
      period: 'Mar 2024 — Atual',
      previous: {
        role: 'Assistente de TI',
        period: 'Mar 2022 — Mar 2024',
        summary: 'Trabalhei com redes de computadores e estudei programação em paralelo, o que me levou à vaga de desenvolvedor.',
      },
      location: 'Presencial',
      summary:
        'Desenvolvo e mantenho os sistemas internos da empresa: um ERP que cobre todo o ciclo comercial (pedidos, estoque, financeiro e faturamento) e uma plataforma fiscal e financeira integrada para emissão de NF-e, boletos e contas a receber.',
      blocks: [
        {
          title: "C# e .NET",
          areas: [
            {
              title: "Arquitetura e camadas",
              items: ["Features completas em camadas (entidade, DAL, validação e tela)", "Mapeamento Fluent (NHibernate)", "Padrões de projeto (CRUD genérico, Singleton, Factory)", "Regras de negócio por perfil de usuário", "Integração com APIs REST", "Modernização de legado (COM)"],
            },
            {
              title: "NHibernate e acesso a dados",
              items: ["Ciclo de vida da sessão", "Conflitos entre ORM e procedures", "Procedures fora da transação do ORM", "CommandTimeout e operações repetidas"],
            },
            {
              title: "Interface (Web Forms)",
              items: ["ASP.NET Web Forms e user controls", "Componentes DevExpress", "JavaScript e CSS", "Layout responsivo", "Máscaras de entrada (DevExpress e AjaxControlToolkit)"],
            },
            {
              title: "Relatórios (DevExpress XtraReports)",
              items: ["Subreports (DataSource e DataMember)", "Migração de relatórios legados", "Parâmetros, ordenação e exportação"],
            },
            {
              title: "Erros e diagnóstico",
              items: ["Tratamento global de exceções (Global.asax)", "Trace listeners", "Erros do banco exibidos ao usuário", "Depuração no navegador (JavaScript)", "Revisão de código"],
            },
            {
              title: "Regras fiscais e validação",
              items: ["CNPJ alfanumérico (validação, máscara e persistência)", "NF-e", "Reforma Tributária", "Rastreabilidade UDI-DI"],
            },
            {
              title: "Processo e segurança",
              items: ["Git com branch por tarefa", "Revisão antes do merge", "Build e testes antes do commit", "Configuração por ambiente", "Revisão de segurança (credenciais, criptografia, SQL injection)"],
            },
          ],
        },
        {
          title: "SQL Server",
          areas: [
            {
              title: "Alterações seguras em produção",
              items: ["Transações com conferência antes do COMMIT", "Controle de concorrência otimista", "Trilha de auditoria", "Rollback de procedures", "Mínimo privilégio"],
            },
            {
              title: "Performance",
              items: ["Operações em lote (MERGE … OUTPUT)", "Substituição de cursores", "Parameter sniffing e OPTION (RECOMPILE)", "Reescrita de procedures", "Tabelas temporárias e variáveis de tabela", "Paginação no banco"],
            },
            {
              title: "Regras de negócio no banco",
              items: ["Triggers", "Dados gerados pelo banco", "Regras em tabelas de configuração e workflow"],
            },
            {
              title: "Diagnóstico",
              items: ["Engenharia reversa de esquemas", "Catalog views (sys.*, OBJECT_DEFINITION)", "Consultas entre bancos", "Travas e concorrência (sp_getapplock)", "Qualidade de dados"],
            },
            {
              title: "Consultas e relatórios",
              items: ["Agregação condicional (SUM(CASE…))", "Limpeza de dados (TRY_CAST)", "Múltiplos result sets (DevExpress)"],
            },
          ],
        },
      ],
      stackTitle: 'Stack na Titaniumfix',
    },
    projects: {
      title: 'Projetos',
      subtitle: 'Uma seleção do que construí.',
      statusDone: 'Concluído',
      statusInProgress: 'Em desenvolvimento',
      code: 'Código',
      access: 'Acessar',
      highlightsLabel: 'Destaques',
      vieiraAi: {
        name: 'Vieira AI — Agendamento para Clínicas',
        category: 'SaaS',
        desc: 'Plataforma de agendamento online para clínicas, com painel de gestão para a equipe e portal para o paciente marcar consultas. O ambiente de teste já está publicado, com domínio próprio e deploy automático.',
        highlights: [
          'Painel da clínica e portal do paciente em Blazor WebAssembly, com API .NET 10 e PostgreSQL',
          'Agenda sem marcação dupla: o próprio banco recusa horários sobrepostos, mesmo em pedidos simultâneos',
          'Dados isolados por clínica em duas camadas (API e Row-Level Security) e acesso por papel, pensado para a LGPD',
          'Segurança testada na prática: teste de invasão interno com 78 ataques simulados, todos barrados após as correções',
          'Publicação com Docker (imagem sem root), Render e Cloudflare Pages, com ambientes de teste e produção separados e deploy automático a cada commit',
          'Infraestrutura protegida: DNS e HTTPS na Cloudflare, HSTS, cabeçalhos de segurança na API (CSP, nosniff) e monitoramento 24h com alerta por e-mail (UptimeRobot)',
        ],
      },
      dima: {
        name: 'Dima — Controle Financeiro',
        category: 'Finanças',
        desc: 'Aplicação full stack de gestão financeira pessoal para controlar receitas e despesas, visualizar gastos e desbloquear recursos premium. Baseada no curso Full Stack .NET do balta.io.',
        highlights: [
          'Controle de receitas e despesas organizado por categorias personalizadas',
          'Dashboard interativo com gráficos mensais (receitas x despesas, por categoria)',
          'Plano premium com integração real de pagamentos via Stripe',
          'App Android em .NET MAUI Blazor Hybrid, com a mesma biblioteca central da versão web',
          'Full stack: SPA em Blazor WebAssembly + API .NET 8 + EF Core + SQL Server',
        ],
      },
      alvorada: {
        name: "Alvorada Coffee — Site de Cafeteria",
        category: "Web",
        desc: "Projeto conceitual de site para uma cafeteria fictícia de cafés especiais, com abertura animada pela rolagem, cardápio com filtro e reserva de mesa. Publicado no Cloudflare Pages.",
        highlights: [
          "Abertura cinematográfica: o vídeo vira uma sequência de quadros desenhados em canvas conforme a rolagem, com versões para computador e celular",
          "Cardápio com filtro por categoria e formulário de reserva com envio por e-mail e atalho para o WhatsApp (modo demonstração)",
          "Performance: a animação só roda quando necessário, imagens WebP, cache longo e respeito a quem prefere menos movimento",
          "Pipeline de mídia em Node.js (FFmpeg e Sharp) que extrai e otimiza os quadros do vídeo; fotos geradas com IA",
          "Back-end feito com .NET 10, EF Core e PostgreSQL: cardápio, reservas com regras de horário e área administrativa; a publicação é o próximo passo",
        ],
      },
      pizza1000: {
        name: "Pizza 1000 — Site e Reservas de Pizzaria",
        category: "Web",
        desc: "Projeto full stack de uma pizzaria fictícia, com cardápio, reserva de mesa em um mapa do salão e painel administrativo com login.",
        highlights: [
          "Cardápio com busca, filtro por categoria e preço por tamanho",
          "Sem reserva dupla: um índice único no banco recusa o segundo pedido, testado com oito pedidos simultâneos",
          "Painel com login para cadastrar pizzas e fotos e para consultar e cancelar reservas",
          "Upload conferido pelo conteúdo do arquivo, não pela extensão, e limite de pedidos por IP",
          "35 testes automatizados (xUnit) das regras de negócio e da API completa, executados no GitHub Actions",
        ],
      },
      vieira: {
        name: 'Vieira Solutions',
        category: 'Web',
        desc: 'Site institucional e landing page para uma agência digital, no ar em produção.',
        highlights: [
          'Formulário de contato que registra os leads no banco de dados',
          'E-mails automáticos de notificação e auto-resposta (MailKit)',
          'Redirecionamento direto para o WhatsApp para contato rápido',
          'Hospedado na Cloudflare Pages com domínio próprio, HTTPS obrigatório e HSTS',
          'Full stack: Blazor WebAssembly + API .NET 10 + EF Core + SQL Server',
        ],
      },
    },
    courses: {
      title: 'Formação & Certificados',
      subtitle: 'Sempre em busca de novos conhecimentos e atualizações tecnológicas.',
      viewCertificate: 'Ver certificado',
      viewDiploma: 'Ver diploma',
      educationTitle: 'Formação',
      postgrad: {
        title: 'Pós-graduação em Administração de Banco de Dados',
        school: 'Estácio',
        year: '2026 — 2027',
        note: 'Em andamento · conclusão em setembro de 2027',
      },
      degree: {
        title: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
        school: 'Universidade Paulista (UNIP)',
        year: '2024',
        note: 'Graduação tecnológica',
      },
      certificatesTitle: 'Certificados',
      items: {
        1: {
          title: 'Fundamentos do Blazor Web Assembly',
          desc: 'Criação de Single Page Applications ricas e interativas utilizando C# e WebAssembly.',
        },
        2: {
          title: '.NET Developer Fundamentals',
          desc: 'A plataforma .NET desde a base: runtime, SDK, CLI e estrutura de projetos.',
        },
        3: {
          title: 'Fundamentos do ASP.NET 6',
          desc: 'Conceitos essenciais no ASP.NET 6 para APIs modernas e aplicações baseadas em microserviços.',
        },
        4: {
          title: 'Fundamentos do C#',
          desc: 'Recursos essenciais da linguagem C#: tipos, controle de fluxo e programação orientada a objetos.',
        },
        5: {
          title: 'Fundamentos do Entity Framework',
          desc: 'Mapeamento objeto-relacional com Entity Framework Core para acesso eficiente a dados.',
        },
        6: {
          title: 'Acesso a dados com .NET, C#, Dapper e SQL Server',
          desc: 'Técnicas com foco em performance para acesso a dados usando Dapper junto ao SQL Server.',
        },
      },
    },
    contact: {
      title: 'Vamos conversar',
      subtitle: 'Estou sempre aberto a novas oportunidades e desafios interessantes.',
      infoHeading: 'Entre em contato',
      emailLabel: 'Email',
      locationLabel: 'Localização',
      locationValue: 'Brasil — Remoto',
      availabilityLabel: 'Disponibilidade',
      availabilityValue: 'Seg–Sex, 9h–18h',
      socialHeading: 'Redes',
      formHeading: 'Envie uma mensagem',
      nameLabel: 'Nome',
      namePlaceholder: 'Seu nome completo',
      countryLabel: 'País',
      countrySearch: 'Buscar país...',
      phoneLabel: 'Celular',
      phonePlaceholder: 'Número',
      emailPlaceholder: 'voce@email.com',
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Conte-me sobre seu projeto ou ideia...',
      submit: 'Enviar mensagem',
      sending: 'Enviando...',
      toastTitle: 'Mensagem enviada!',
      toastDesc: 'Obrigado pelo contato — retorno em breve.',
      toastErrorTitle: 'Algo deu errado',
      toastErrorDesc: 'Não foi possível enviar sua mensagem. Tente novamente ou me envie um e-mail.',
    },
    footer: { rights: 'Todos os direitos reservados.' },
  },
} as const;

// Union of both languages: each one keeps its own literal strings, so assigning
// translations[lang] type-checks (it failed before because 'PT' !== 'EN').
export type Translation = (typeof translations)[Lang];
