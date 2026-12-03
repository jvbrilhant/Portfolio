import images from './images.json';

export type Lang = 'en' | 'pt';

export interface ProjectCopy {
  title: string;
  subtitle: string;
  client: string;
  role: string;
  services: string;
  tools?: string;
  overview: string[];
  discovery: string[];
  solution: string[];
  result: string[];
}

export interface Project {
  slug: string;
  /** Catalogue number printed on the sleeve and the record label. */
  cat: string;
  year: string;
  /** Short line under the album on the home page ("Design system", "Mobile app"…). */
  kind: { en: string; pt: string };
  /**
   * Typographic cover to render. See src/components/covers/Cover.astro.
   * To use an image instead, drop a square file in public/covers/ and set
   * `coverImage: 'covers/<file>.jpg'`: it takes priority over the typographic one.
   */
  cover: string;
  coverImage?: string;
  /** Colour of the record label in the centre of the vinyl. */
  label: string;
  link?: string;
  en: ProjectCopy;
  pt: ProjectCopy;
}

export const projects: Project[] = [
  {
    slug: 'design-system',
    coverImage: 'covers/design-system.webp',
    cat: 'BRL-001',
    year: '2026',
    kind: { en: 'Design system', pt: 'Design system' },
    cover: 'design-system',
    label: '#a7d8fb',
    en: {
      title: 'Design System for GIM Estratégias Digitais',
      subtitle: 'A self-initiated Figma system that cut wireframe production time by 60%',
      client: 'GIM',
      role: 'Product Designer (self-initiated)',
      services: 'Design system creation',
      tools: 'Figma',
      overview: [
        'Every new project at GIM started its wireframes from zero, even when the same components showed up across dozens of client briefs. Nobody asked me to fix this. I built a centralised design system on my own initiative because I could see the pattern costing the team time every single sprint.',
      ],
      discovery: [
        'I tracked how long it actually took to move from discovery to high-fidelity handoff across recent projects. The pattern was consistent: teams were rebuilding the same buttons, cards, navigation patterns and form elements from scratch on every brief, with small inconsistencies creeping in depending on who built what.',
        'There was no shared library, no naming convention and no single source of truth for components already in production. It also cost consistency: the client portfolio spanned tech, banking and gaming, and every brand needed its own visual language built on the same underlying patterns.',
      ],
      solution: [
        'I audited screens across active and past projects, pulled out the components that repeated most often, and built a centralised Figma library organised around components, icons and reference screens. It was structured so a designer could start a new project by pulling from the library instead of opening a blank canvas.',
        'I presented the system to the team and to leadership, walked everyone through it in a live session, and set a clear expectation: new projects build from the library first, and only create new components when the library genuinely has a gap.',
      ],
      result: [
        'I measured delivery time before and after using sprint retrospective data. Wireframe production dropped from seven days to three, a 60% reduction. The system kept running after I moved into a senior role, and the team still used it after I left.',
      ],
    },
    pt: {
      title: 'Design System para a GIM Estratégias Digitais',
      subtitle: 'Um sistema no Figma, criado por iniciativa própria, que reduziu em 60% o tempo de produção de wireframes',
      client: 'GIM',
      role: 'Product Designer (iniciativa própria)',
      services: 'Criação de design system',
      tools: 'Figma',
      overview: [
        'Todo projeto novo na GIM começava os wireframes do zero, mesmo quando os mesmos componentes apareciam em dezenas de briefings. Ninguém me pediu para resolver isso. Construí um design system centralizado por conta própria, porque via esse padrão custando tempo ao time em todas as sprints.',
      ],
      discovery: [
        'Medi quanto tempo realmente levávamos da descoberta até o handoff em alta fidelidade nos projetos recentes. O padrão se repetia: o time reconstruía do zero os mesmos botões, cards, navegações e formulários em cada briefing, com pequenas inconsistências surgindo conforme quem desenhava.',
        'Não havia biblioteca compartilhada, convenção de nomes nem uma fonte única para os componentes que já estavam em produção. Isso também custava consistência: a carteira de clientes ia de tecnologia a bancos e games, e cada marca precisava de uma linguagem própria sobre os mesmos padrões de base.',
      ],
      solution: [
        'Auditei telas de projetos ativos e antigos, separei os componentes que mais se repetiam e montei uma biblioteca centralizada no Figma, organizada em componentes, ícones e telas de referência. A estrutura permitia começar um projeto puxando da biblioteca em vez de abrir um canvas em branco.',
        'Apresentei o sistema ao time e à liderança, conduzi uma sessão ao vivo mostrando como usá-lo e combinei uma regra clara: projetos novos partem da biblioteca, e componentes novos só nascem quando existe uma lacuna de verdade.',
      ],
      result: [
        'Medi o tempo de entrega antes e depois com dados das retrospectivas. A produção de wireframes caiu de sete para três dias, uma redução de 60%. O sistema seguiu rodando quando assumi uma função sênior, e o time continuou usando depois que saí da empresa.',
      ],
    },
  },
  {
    slug: 'redesigning-legal-filing-workflows',
    coverImage: 'covers/redesigning-legal-filing-workflows.webp',
    cat: 'BRL-002',
    year: '2026',
    kind: { en: 'Dashboard', pt: 'Dashboard' },
    cover: 'legal',
    label: '#9ad7ce',
    en: {
      title: 'Redesigning legal filing workflows',
      subtitle: 'Centralising data and reducing cognitive load for Caixa’s judicial filing team',
      client: 'Caixa Econômica Federal, via Fóton Informática',
      role: 'UX/UI Designer, UX Researcher',
      services: 'Dashboard design',
      overview: [
        'Caixa’s legal filing team worked across a legacy system and an Excel sheet someone updated by hand. The system was too complex for daily use: every field sat in one table at the same visual weight. I treated it as several problems, not one.',
        'Team: me as the only designer, 2 developers and 4 product managers.',
      ],
      discovery: [
        'Before opening Figma, I ran three rounds of research with the filing team. The stakeholder asked for 24 real-time fields, so I asked which ones they opened first on a Monday. Card sorting in Maze with 10 users, in three tiers, answered it: only 4 of the 24 were used every day.',
        'Then engineering ran the numbers and came back with a database limit. Showing all 24 fields in real time wasn’t an option either way.',
      ],
      solution: [
        'The 4 daily fields became quick filters, and the other 20 moved to an advanced panel. Navigation moved to tabs (Contract, Parties, Assets, Other). Both data sources now sit in one dashboard.',
        'The screens didn’t follow the bank’s design system, so I rebuilt them with Caixa’s components. While doing that, I audited the components with the two developers and found 16 missing and 12 broken. The missing ones were built, some by me and the rest by teammates, and the broken ones were fixed. That cut the developers’ rework.',
      ],
      result: [
        'I followed the dashboard through build, QA and release. The product owner and the daily users signed off. Across my Maze usability tests at Caixa, average task success was 86.5%, with 5 users per project.',
        'What I’d measure next: time to file a case, before and after. We didn’t have that baseline.',
      ],
    },
    pt: {
      title: 'Redesenhando o fluxo de protocolos judiciais',
      subtitle: 'Centralizando dados e reduzindo a carga cognitiva do time de protocolo judicial da Caixa',
      client: 'Caixa Econômica Federal, via Fóton Informática',
      role: 'UX/UI Designer, UX Researcher',
      services: 'Design de dashboard',
      overview: [
        'O time de protocolo judicial da Caixa trabalhava entre um sistema legado e uma planilha de Excel atualizada à mão. O sistema era complexo demais para o uso diário: todos os campos ficavam numa tabela só, com o mesmo peso visual. Tratei isso como vários problemas, não como um só.',
        'Time: o design só comigo, 2 desenvolvedores e 4 product managers.',
      ],
      discovery: [
        'Antes de abrir o Figma, fiz três rodadas de pesquisa com o time de protocolo. O stakeholder pediu 24 campos em tempo real, então perguntei quais eles abriam primeiro numa segunda-feira. Um card sorting no Maze com 10 usuários, em três níveis, respondeu: só 4 dos 24 eram usados todos os dias.',
        'Depois a engenharia fez as contas e voltou com um limite de banco de dados. Mostrar os 24 campos em tempo real não era viável de nenhum jeito.',
      ],
      solution: [
        'Os 4 campos diários viraram filtros rápidos, e os outros 20 foram para um painel avançado. A navegação passou para abas (Contrato, Partes, Bens, Outros). As duas fontes de dados agora ficam num só dashboard.',
        'As telas não seguiam o design system do banco, então as reconstruí com os componentes da Caixa. Nesse processo, auditei os componentes com os dois desenvolvedores e encontramos 16 faltando e 12 com defeito. Os que faltavam foram construídos, alguns por mim e o resto por colegas, e os com defeito foram corrigidos. Isso reduziu o retrabalho dos desenvolvedores.',
      ],
      result: [
        'Acompanhei o dashboard da construção ao QA e ao lançamento. O product owner e os usuários do dia a dia aprovaram. Nos meus testes de usabilidade no Maze na Caixa, a taxa média de sucesso nas tarefas foi de 86,5%, com 5 usuários por projeto.',
        'O que eu mediria a seguir: o tempo para protocolar um caso, antes e depois. Não tínhamos essa linha de base.',
      ],
    },
  },
  {
    slug: 'bioeconomy-challenge',
    coverImage: 'covers/bioeconomy-challenge.webp',
    cat: 'BRL-003',
    year: '2026',
    kind: { en: 'Website redesign', pt: 'Redesign de site' },
    cover: 'bioeconomy-challenge',
    label: '#e2a549',
    link: 'https://bioeconomychallenge.org/',
    en: {
      title: 'Bioeconomy Challenge: Year one',
      subtitle: 'Redesigning a two-week launch site for a coalition that now has more than 100 organisations',
      client: 'NatureFinance',
      role: 'Product Designer and Developer, end to end: from the content brief to launch and ongoing maintenance',
      services: 'Product design, UI and interaction design, WordPress development, custom Elementor widgets, responsive design, newsletter integration',
      tools: 'Figma, WordPress, Elementor, PHP, JavaScript, Mailchimp, Weglot',
      overview: [
        'A year after its launch at COP30, the Bioeconomy Challenge had more than 100 organisations involved and four working groups under way. NatureFinance sent a new content brief with a page map: About us with governance and members, Working Groups, News & Events, Resources, an FAQ, a community directory and a newsletter. The site I had built in two weeks for the launch wasn’t designed to hold that much, so I redesigned it.',
      ],
      discovery: [
        'I started with two homepage proposals in different tones. Editorial read like a publication. Sun Flow was built around the sun in the logo and large blocks of colour. The client chose parts of each: Sun Flow’s yellow roadmap and its “Why it matters” layout stayed, while the orange bars on headings, the news ticker and the background textures were cut. That feedback became one direction, which I carried into the inner pages over several rounds of layouts for About us and Working Groups. Every page was approved in Figma before I started building.',
      ],
      solution: [
        'I rebuilt the site in WordPress with Elementor, so the team can keep editing it on their own. Where Elementor’s own widgets couldn’t do what the design needed, I wrote my own plugins: a roadmap that fills in as you scroll, a quote carousel, a list that reveals a photo on hover, a tab explorer for the ten principles, and a motion plugin for entrances and colour panels that grow to the edge of the screen. All of their settings live in the Elementor panel, so changing a date or a photo doesn’t need a developer.',
        'News & Events got category filters and an article layout that keeps the title and share links in view while the text scrolls. Each publication in Resources has its own page, with a download button that only appears when a file is attached. On mobile, every section follows the same spacing, links to a section stop below the fixed header, and the menu shows which items open a submenu. Visitors can join the newsletter from the home page or from a pop-up that appears at most once a month.',
      ],
      result: [
        'The redesign also took two weeks. The new site went live in November 2026 for the first anniversary, in English, Portuguese and Spanish, alongside four new stories based on conversations with the working group leads. Since launch, 256 people have signed up for the newsletter: a small list by design, made up of the members and partners the coalition exists to reach.',
      ],
    },
    pt: {
      title: 'Bioeconomy Challenge: Ano um',
      subtitle: 'O redesign de um site feito em duas semanas, para uma coalizão que hoje reúne mais de 100 organizações',
      client: 'NatureFinance',
      role: 'Product Designer e Desenvolvedor, de ponta a ponta: do briefing de conteúdo ao lançamento e à manutenção',
      services: 'Product design, design de interface e de interação, desenvolvimento em WordPress, widgets próprios para Elementor, design responsivo, integração de newsletter',
      tools: 'Figma, WordPress, Elementor, PHP, JavaScript, Mailchimp, Weglot',
      overview: [
        'Um ano depois do lançamento na COP30, o Bioeconomy Challenge tinha mais de 100 organizações envolvidas e quatro grupos de trabalho em andamento. A NatureFinance mandou um novo briefing de conteúdo com o mapa de páginas: About us com governança e membros, Working Groups, News & Events, Resources, FAQ, um diretório da comunidade e uma newsletter. O site que eu tinha feito em duas semanas para o lançamento não foi pensado para tanto conteúdo, então eu o redesenhei.',
      ],
      discovery: [
        'Comecei com duas propostas de home com tons diferentes. A Editorial lembrava uma publicação. A Sun Flow partia do sol do logo e de grandes blocos de cor. A cliente escolheu partes de cada uma: ficaram o roadmap amarelo e o layout de “Why it matters” da Sun Flow, e saíram as barras laranja nos títulos, o letreiro de notícias e as texturas de fundo. Esse retorno virou uma direção única, que levei para as páginas internas em algumas rodadas de layout de About us e Working Groups. Todas as páginas foram aprovadas no Figma antes de eu começar a construir.',
      ],
      solution: [
        'Reconstruí o site em WordPress com Elementor, para que a equipe continue editando sozinha. Onde os widgets do Elementor não davam conta do design, escrevi meus próprios plugins: um roadmap que se preenche com a rolagem, um carrossel de citações, uma lista que revela uma foto no hover, um explorador em abas para os dez princípios e um plugin de movimento para as entradas e para os painéis de cor que crescem até a borda da tela. Todos os ajustes ficam no painel do Elementor, então trocar uma data ou uma foto não depende de um desenvolvedor.',
        'News & Events ganhou filtros por categoria e um layout de artigo que mantém o título e os links de compartilhamento à vista enquanto o texto rola. Cada publicação em Resources tem página própria, com um botão de download que só aparece quando há arquivo anexado. No celular, todas as seções seguem o mesmo espaçamento, os links para seções param abaixo do cabeçalho fixo e o menu mostra quais itens abrem um submenu. A newsletter pode ser assinada na home ou num pop-up que aparece no máximo uma vez por mês.',
      ],
      result: [
        'O redesign também levou duas semanas. O novo site entrou no ar em novembro de 2026, no primeiro aniversário, em inglês, português e espanhol, junto com quatro novas histórias baseadas em conversas com os líderes dos grupos de trabalho. Desde o lançamento, 256 pessoas assinaram a newsletter: uma lista pequena de propósito, formada pelos membros e parceiros que a coalizão existe para alcançar.',
      ],
    },
  },
  {
    slug: 'bioeconomia-brasil',
    coverImage: 'covers/bioeconomia-brasil.webp',
    cat: 'BRL-004',
    year: '2023',
    kind: { en: 'Multilingual website', pt: 'Site multilíngue' },
    cover: 'bioeconomia-brasil',
    label: '#e9a07c',
    en: {
      title: 'Bioeconomia Brasil',
      subtitle: 'A platform where five languages, including Arabic right-to-left, all feel equally native',
      client: 'GIZ, via GIM',
      role: 'Developer and Product Designer, end to end: from briefing to launch and ongoing maintenance',
      services: 'Product design, web design, multilingual content structure, RTL layout, WordPress implementation, localisation coordination',
      tools: 'Figma, WordPress, RTL layout implementation, translation coordination',
      overview: [
        'The Brazil–Germany Cooperation for Sustainable Development needed a digital home for its bioeconomy initiative in the Amazon, a programme connecting producers, seed guardians, researchers and institutional partners. The site had to work just as clearly for a Brazilian smallholder as for a German policy reader.',
      ],
      discovery: [
        'The main constraint was language. The platform had to serve five languages, Portuguese, English, French, German and Arabic, without any of them feeling like an afterthought. Arabic in particular meant designing for right-to-left reading from the first layout.',
      ],
      solution: [
        'I wrote the core English content myself and coordinated the translation approval flow with stakeholders across languages and time zones. In Figma, I built the component system with language variants from the start, so right-to-left had the same support as the other four languages. I implemented the localised versions directly in WordPress and tested each language’s typography and spacing separately, since what worked in Portuguese often broke in Arabic.',
      ],
      result: [
        'The platform is now GIZ’s public hub for the bioeconomy programme, with content, testimonials and publications navigable natively in all five languages.',
      ],
    },
    pt: {
      title: 'Bioeconomia Brasil',
      subtitle: 'Uma plataforma em que cinco idiomas, incluindo o árabe da direita para a esquerda, soam igualmente nativos',
      client: 'GIZ, via GIM',
      role: 'Desenvolvedor e Product Designer, de ponta a ponta: do briefing ao lançamento e à manutenção',
      services: 'Product design, web design, estrutura de conteúdo multilíngue, layout RTL, implementação em WordPress, coordenação de localização',
      tools: 'Figma, WordPress, layout RTL, coordenação de traduções',
      overview: [
        'A Cooperação Brasil–Alemanha para o Desenvolvimento Sustentável precisava de uma casa digital para sua iniciativa de bioeconomia na Amazônia, um programa que conecta produtores, guardiões de sementes, pesquisadores e parceiros institucionais. O site tinha que funcionar com a mesma clareza para um pequeno produtor brasileiro e para um leitor de políticas públicas na Alemanha.',
      ],
      discovery: [
        'A principal restrição era o idioma. A plataforma precisava atender cinco idiomas, português, inglês, francês, alemão e árabe, sem que nenhum parecesse um improviso. O árabe, em especial, exigia pensar a leitura da direita para a esquerda desde o primeiro layout.',
      ],
      solution: [
        'Escrevi o conteúdo base em inglês e coordenei o fluxo de aprovação das traduções com pessoas de vários idiomas e fusos horários. No Figma, construí o sistema de componentes com variantes de idioma desde o início, para que a leitura da direita para a esquerda tivesse o mesmo suporte dos outros quatro idiomas. Implementei as versões localizadas direto no WordPress e testei a tipografia e o espaçamento de cada idioma separadamente, em vez de supor que o que funcionava em português funcionaria em árabe.',
      ],
      result: [
        'Hoje a plataforma é o hub público da GIZ para o programa de bioeconomia, com conteúdos, depoimentos e publicações navegáveis de forma nativa nos cinco idiomas.',
      ],
    },
  },
  {
    slug: 'abrace',
    coverImage: 'covers/abrace.webp',
    cat: 'BRL-005',
    year: '2025',
    kind: { en: 'Website & donations', pt: 'Site e doações' },
    cover: 'abrace',
    label: '#feb837',
    en: {
      title: 'Abrace',
      subtitle: 'Supporting families of children with cancer through careful design and resilient engineering',
      client: 'Abrace (Associação Brasileira de Assistência às Famílias de Crianças Portadoras de Câncer e Hemopatias), via GIM',
      role: 'Developer and Product Designer, end to end: from briefing to launch and ongoing maintenance',
      services: 'Product design, web development, WordPress, design system, CRM and donation integrations, performance and SEO',
      tools: 'Figma, WordPress, Cielo, RD Station, Google Analytics, Search Console, AI-assisted optimisation',
      overview: [
        'Abrace supports families of children with cancer and blood disorders. When I joined as developer and product designer, their digital presence was fragile: at risk of downtime, disconnected from their CRM and donation systems, and not built to last.',
      ],
      discovery: [
        'The biggest risk was operational. Migrating hosting while keeping every donor record and recurring subscription running without interruption was the hard constraint. Get that wrong, and real donors lose the ability to give in the middle of their relationship with the organisation.',
      ],
      solution: [
        'I led the project end to end: architecture planning, a custom design system built for consistency and scale, and a WordPress rebuild integrated with Cielo for donations and RD Station for CRM. I set up Google Analytics and Search Console to follow performance after launch, and I use AI tools to diagnose issues and guide monthly optimisation.',
      ],
      result: [
        'Monthly active users grew 47% in the first 3 months after launch (Google Analytics), and the migration happened with zero downtime and every donor’s history intact. Months after handoff, the client still points to the site’s reliability.',
      ],
    },
    pt: {
      title: 'Abrace',
      subtitle: 'Apoio a famílias de crianças com câncer, com design cuidadoso e engenharia resiliente',
      client: 'Abrace (Associação Brasileira de Assistência às Famílias de Crianças Portadoras de Câncer e Hemopatias), via GIM',
      role: 'Desenvolvedor e Product Designer, de ponta a ponta: do briefing ao lançamento e à manutenção',
      services: 'Product design, desenvolvimento web, WordPress, design system, integrações de CRM e doações, performance e SEO',
      tools: 'Figma, WordPress, Cielo, RD Station, Google Analytics, Search Console, otimização assistida por IA',
      overview: [
        'A Abrace apoia famílias de crianças com câncer e doenças do sangue. Quando entrei como desenvolvedor e product designer, a presença digital deles era frágil: com risco de ficar fora do ar, desconectada do CRM e do sistema de doações, e sem estrutura para durar.',
      ],
      discovery: [
        'O maior risco era operacional. Migrar a hospedagem mantendo cada registro de doador e cada doação recorrente funcionando, sem interrupção, era a restrição mais dura. Se isso desse errado, doadores de verdade perderiam a possibilidade de contribuir no meio da sua relação com a instituição.',
      ],
      solution: [
        'Conduzi o projeto de ponta a ponta: planejamento da arquitetura, um design system próprio pensado para consistência e escala, e a reconstrução em WordPress integrada à Cielo para doações e ao RD Station como CRM. Configurei Google Analytics e Search Console para acompanhar o desempenho depois do lançamento, e uso ferramentas de IA para diagnosticar problemas e orientar a otimização mensal.',
      ],
      result: [
        'Os usuários ativos mensais cresceram 47% nos 3 primeiros meses depois do lançamento (Google Analytics), e a migração aconteceu sem nenhum minuto fora do ar e com todo o histórico de doadores preservado. Meses depois da entrega, o cliente ainda destaca a estabilidade do site.',
      ],
    },
  },
  {
    slug: 'stag',
    coverImage: 'covers/stag.webp',
    cat: 'BRL-006',
    year: '2026',
    kind: { en: 'Website redesign', pt: 'Redesign de site' },
    cover: 'stag',
    label: '#e9661b',
    link: 'https://stagestagios.com.br/',
    en: {
      title: 'Stag: Website redesign',
      subtitle: 'Giving a 40-year-old brand the modern voice it deserved',
      client: 'Stag, via GIM',
      role: 'Developer and Product Designer, end to end: from briefing to launch',
      services: 'Product design, web development, WordPress, CRM integration',
      tools: 'Figma, WordPress, Elementor, CRM integration',
      overview: [
        'Stag is a 40-year-old internship consultancy connecting students and companies across Brazil. The brand had real credibility, but the site felt dated and wasn’t reaching its actual audience: young students entering the job market for the first time.',
      ],
      discovery: [
        'The client knew something was off but not what to fix. My job was to turn “this feels old” into concrete design decisions that made the brand feel current while keeping 40 years of trust.',
      ],
      solution: [
        'I led the redesign end to end, from positioning to final build. I prototyped the full experience in high fidelity in Figma first, so the client could validate the direction before development started. The site was built on WordPress with Elementor, with CRM integration and a form database built around how the client captures and follows up on leads.',
      ],
      result: [
        'The client responded to the first delivery with immediate enthusiasm, and the whole project shipped in 30 days, which is fast for a full brand and site redesign.',
      ],
    },
    pt: {
      title: 'Stag: Redesign do site',
      subtitle: 'Uma voz atual para uma marca com 40 anos de história',
      client: 'Stag, via GIM',
      role: 'Desenvolvedor e Product Designer, de ponta a ponta: do briefing ao lançamento',
      services: 'Product design, desenvolvimento web, WordPress, integração com CRM',
      tools: 'Figma, WordPress, Elementor, integração com CRM',
      overview: [
        'A Stag é uma consultoria de estágios com 40 anos de mercado, que conecta estudantes e empresas em todo o Brasil. A marca tinha credibilidade de sobra, mas o site parecia datado e não falava com o público de verdade: estudantes jovens entrando no mercado de trabalho pela primeira vez.',
      ],
      discovery: [
        'O cliente sabia que algo estava errado, mas não sabia o quê. Meu papel foi transformar “isso parece velho” em decisões de design concretas, que deixassem a marca atual sem perder 40 anos de confiança.',
      ],
      solution: [
        'Conduzi o redesign de ponta a ponta, do posicionamento à entrega final. Prototipei a experiência completa em alta fidelidade no Figma antes de tudo, para que o cliente validasse a direção antes do desenvolvimento começar. O site foi construído em WordPress com Elementor, com integração ao CRM e um banco de formulários pensado para a forma como o cliente capta e acompanha os leads.',
      ],
      result: [
        'O cliente recebeu a primeira entrega com entusiasmo imediato, e o projeto inteiro foi entregue em 30 dias, um prazo curto para um redesign completo de marca e site.',
      ],
    },
  },
  {
    slug: 'cepel-nzeb',
    coverImage: 'covers/cepel-nzeb.webp',
    cat: 'BRL-007',
    year: '2025',
    kind: { en: 'Virtual tour', pt: 'Tour virtual' },
    cover: 'cepel',
    label: '#bcf215',
    en: {
      title: 'Cepel NZEB',
      subtitle: 'Bringing a building that didn’t exist yet to life through an interactive virtual tour',
      client: 'GIZ, via GIM',
      role: 'Product Designer, Product Owner',
      services: 'Product design, web design, interactive virtual tour, WordPress, front-end and back-end customisation',
      tools: 'Figma, WordPress, custom-configured virtual tour plugin',
      overview: [
        'Cepel needed to promote its Near Zero Energy Building (NZEB) concept at conferences across Brazil, but the house wasn’t finished yet. There was no building to show, only renderings and a concept that had to feel real to an audience that couldn’t walk through it.',
      ],
      discovery: [
        'Looking at the early project photos, I saw the actual brief: make people feel the building before it exists. A standard institutional site with static renders wouldn’t communicate what it’s like to be in the space. So I proposed an interactive virtual tour, treating the site itself as a stand-in for the visit.',
      ],
      solution: [
        'I prototyped the whole experience in Figma before touching code, then built the site in WordPress with a dedicated virtual tour plugin. Making the plugin follow the interaction model I had designed took extensive front-end and back-end customisation. I owned it end to end: concept, design and implementation, with no handoff to a separate developer.',
      ],
      result: [
        'The site gave Cepel a way to present the NZEB concept at conferences before construction was complete, turning an unfinished building into something people could explore. Some content has changed since handoff: the recordings show the site as it is today, and the virtual tour and technology screens are archived.',
      ],
    },
    pt: {
      title: 'Cepel NZEB',
      subtitle: 'Um prédio que ainda não existia, apresentado por meio de um tour virtual interativo',
      client: 'GIZ, via GIM',
      role: 'Product Designer, Product Owner',
      services: 'Product design, web design, tour virtual interativo, WordPress, customização de front-end e back-end',
      tools: 'Figma, WordPress, plugin de tour virtual configurado sob medida',
      overview: [
        'O Cepel precisava divulgar seu conceito de Edificação de Energia Quase Zero (NZEB) em congressos pelo Brasil, mas a casa ainda não estava pronta. Não havia prédio para mostrar, só renderizações e um conceito que precisava parecer real para um público que não podia andar por ele.',
      ],
      discovery: [
        'Olhando as primeiras fotos da obra, entendi o briefing de verdade: fazer as pessoas sentirem o prédio antes de ele existir. Um site institucional com renders estáticos não passaria a experiência de estar no espaço. Então propus um tour virtual interativo, tratando o próprio site como substituto da visita.',
      ],
      solution: [
        'Prototipei toda a experiência no Figma antes de escrever código e depois construí o site em WordPress com um plugin de tour virtual. Fazer o plugin seguir o modelo de interação que eu tinha desenhado exigiu bastante customização de front-end e back-end. Fui responsável de ponta a ponta: conceito, design e implementação, sem repassar para outro desenvolvedor.',
      ],
      result: [
        'O site deu ao Cepel uma forma de apresentar o conceito NZEB em congressos antes do fim da obra, transformando um prédio inacabado em algo que as pessoas podiam explorar. Parte do conteúdo mudou depois da entrega: as gravações mostram o site como está hoje, e as telas do tour virtual e de tecnologias são arquivadas.',
      ],
    },
  },
  {
    slug: 'universo-paralello',
    coverImage: 'covers/universo-paralello.webp',
    cat: 'BRL-008',
    year: '2025',
    kind: { en: 'Festival website', pt: 'Site de festival' },
    cover: 'universo-paralello',
    label: '#ffc323',
    link: 'https://vilamundo.com/universo-paralello/',
    en: {
      title: 'Universo Paralello: Vila Mundo',
      subtitle: 'Living the festival from the inside',
      client: 'Vila Mundo Hospedagem & Infraestrutura, via GIM',
      role: 'Product Designer, Product Owner',
      services: 'Product design, web design',
      tools: 'Figma, WordPress, multilingual content structure, Google Analytics',
      overview: [
        'Vila Mundo builds accommodation for events, mixing outdoor freedom with hotel-level comfort. For the 19th edition of Universo Paralello, one of Brazil’s biggest festivals, they wanted to turn “a place to sleep” into “a place to belong”.',
      ],
      discovery: [
        'The challenge was translating something physical and sensory, arriving at a festival, into a website that makes you feel it before you’ve bought a ticket. Generic hospitality templates would have flattened exactly what makes the offer special.',
      ],
      solution: [
        'The platform covers multilingual check-in, shaded villages, lounges, food and infrastructure, and each section is written and laid out to feel like arriving at the festival. Visual storytelling and simple navigation turn the logistics, tent types, capacity and add-ons, into a sequence that is easy to follow.',
      ],
      result: [
        'Vila Mundo has hosted 4,000+ guests across 11 projects, and guests now book accommodation through the same platform that introduces the festival.',
      ],
    },
    pt: {
      title: 'Universo Paralello: Vila Mundo',
      subtitle: 'Viver o festival por dentro',
      client: 'Vila Mundo Hospedagem & Infraestrutura, via GIM',
      role: 'Product Designer, Product Owner',
      services: 'Product design, web design',
      tools: 'Figma, WordPress, estrutura de conteúdo multilíngue, Google Analytics',
      overview: [
        'A Vila Mundo cria hospedagens para eventos, misturando a liberdade do ar livre com conforto de hotel. Para a 19ª edição do Universo Paralello, um dos maiores festivais do Brasil, a ideia era transformar “um lugar para dormir” em “um lugar para pertencer”.',
      ],
      discovery: [
        'O desafio era traduzir algo físico e sensorial, a chegada a um festival, num site que faz você sentir isso antes mesmo de comprar o ingresso. Templates genéricos de hospedagem achatariam justamente o que torna a proposta especial.',
      ],
      solution: [
        'A plataforma reúne check-in multilíngue, vilas com sombra, lounges, alimentação e infraestrutura, e cada seção foi escrita e diagramada para parecer a chegada ao festival. Narrativa visual e navegação simples transformam a logística, tipos de barraca, capacidade e adicionais, numa sequência fácil de seguir.',
      ],
      result: [
        'A Vila Mundo já recebeu mais de 4.000 hóspedes em 11 projetos, e hoje os hóspedes reservam a hospedagem na mesma plataforma que apresenta o festival.',
      ],
    },
  },
  {
    slug: 'logali',
    coverImage: 'covers/logali.webp',
    cat: 'BRL-009',
    year: '2022',
    kind: { en: 'Mobile app', pt: 'App mobile' },
    cover: 'logali',
    label: '#ec4677',
    en: {
      title: 'Logali',
      subtitle: 'Event discovery that gives a small poetry night the same shot as a major festival',
      client: 'Academic project',
      role: 'Project Manager, Product Designer',
      services: 'UX/UI design, mobile design',
      tools: 'Figma, recommendation system design, mobile UX',
      overview: [
        'Brasília’s events scene is busy but uneven: well-funded events get visibility, smaller and grassroots ones don’t, which leaves organisers and attendees with a fragmented, unequal picture of what’s actually happening in the city.',
      ],
      discovery: [
        'Plenty of platforms already list events. The design problem was giving a grassroots poetry night the same chance at visibility as a major festival, without becoming just another feed people scroll past.',
      ],
      solution: [
        'I designed Logali as a mobile app built around personalised recommendations and social proof, showing people which events their friends are going to. That does two things at once: it puts smaller events in front of the people most likely to care about them, and it uses social context to make discovery feel less like browsing and more like being invited.',
      ],
      result: [
        'Logali gives smaller organisers a realistic path to visibility that doesn’t depend on ad spend, and gives attendees a more personal way to find events worth their time.',
      ],
    },
    pt: {
      title: 'Logali',
      subtitle: 'Descoberta de eventos que dá a um sarau de poesia a mesma chance de um grande festival',
      client: 'Projeto acadêmico',
      role: 'Gerente de Projeto, Product Designer',
      services: 'UX/UI design, design mobile',
      tools: 'Figma, design de sistema de recomendação, UX mobile',
      overview: [
        'A cena de eventos de Brasília é movimentada, mas desigual: eventos com dinheiro ganham visibilidade, os menores e independentes não, e tanto organizadores quanto público ficam com uma visão fragmentada e desigual do que realmente acontece na cidade.',
      ],
      discovery: [
        'Várias plataformas já listam eventos. O problema de design era dar a um sarau de poesia independente a mesma chance de ser visto que um grande festival, sem virar mais um feed que as pessoas rolam sem ver.',
      ],
      solution: [
        'Desenhei o Logali como um app mobile baseado em recomendações personalizadas e prova social, mostrando a quais eventos os amigos da pessoa vão. Isso resolve duas coisas ao mesmo tempo: leva os eventos menores até quem tem mais chance de se interessar por eles e usa o contexto social para que descobrir um evento pareça menos uma busca e mais um convite.',
      ],
      result: [
        'O Logali dá aos pequenos organizadores um caminho realista para serem vistos sem depender de mídia paga, e dá ao público uma forma mais pessoal de encontrar eventos que valem o seu tempo.',
      ],
    },
  },
  {
    slug: 'suindara-app',
    coverImage: 'covers/suindara-app.webp',
    cat: 'BRL-010',
    year: '2024',
    kind: { en: 'Mobile app', pt: 'App mobile' },
    cover: 'suindara-app',
    label: '#daa421',
    en: {
      title: 'Suindara: App',
      subtitle: 'Turning everyday people into part of the Cerrado’s real-time monitoring network',
      client: 'Instituto Cerrados',
      role: 'Product Designer',
      services: 'App design, software',
      tools: 'Figma, geolocation-based interaction design',
      overview: [
        'Instituto Cerrados is working to protect 1 million hectares of the Cerrado by 2050, one of the most biodiverse and threatened ecosystems in the world. They needed a way to turn everyday people, as well as researchers, into active participants in monitoring deforestation, wildfires and land degradation.',
      ],
      discovery: [
        'The challenge was designing for people in the field, often with unreliable connectivity, who need to report something urgent, a heat source or a fire risk, in seconds. Every extra step costs time they don’t have.',
      ],
      solution: [
        'I designed the Suindara app around geolocated, low-friction reporting: people flag heat sources and fire risks in a few steps and receive real-time fire risk forecasts based on climate conditions. Educational content and conservation updates sit alongside the reporting tools, so the app works both as an alert system and as a reason to come back.',
      ],
      result: [
        'The app gives Instituto Cerrados a distributed monitoring network built on public participation, which covers far more ground than institutional resources alone could.',
      ],
    },
    pt: {
      title: 'Suindara: App',
      subtitle: 'Pessoas comuns como parte da rede de monitoramento do Cerrado em tempo real',
      client: 'Instituto Cerrados',
      role: 'Product Designer',
      services: 'Design de app, software',
      tools: 'Figma, design de interação baseado em geolocalização',
      overview: [
        'O Instituto Cerrados trabalha para proteger 1 milhão de hectares do Cerrado até 2050, um dos ecossistemas mais biodiversos e ameaçados do mundo. Eles precisavam de uma forma de transformar pessoas comuns, além dos pesquisadores, em participantes ativos no monitoramento de desmatamento, queimadas e degradação do solo.',
      ],
      discovery: [
        'O desafio era desenhar para quem está em campo, muitas vezes com conexão instável, e precisa reportar algo urgente, um foco de calor ou um risco de incêndio, em segundos. Cada passo a mais custa um tempo que essas pessoas não têm.',
      ],
      solution: [
        'Desenhei o app Suindara em torno de registros geolocalizados e sem atrito: a pessoa sinaliza focos de calor e riscos de incêndio em poucos passos e recebe previsões de risco de fogo em tempo real com base nas condições climáticas. Conteúdo educativo e novidades de conservação ficam ao lado das ferramentas de registro, para que o app funcione como sistema de alerta e também como motivo para voltar.',
      ],
      result: [
        'O app dá ao Instituto Cerrados uma rede de monitoramento distribuída, baseada na participação das pessoas, que cobre uma área muito maior do que os recursos institucionais sozinhos cobririam.',
      ],
    },
  },
  {
    slug: 'suindara-dashboard',
    coverImage: 'covers/suindara-dashboard.webp',
    cat: 'BRL-011',
    year: '2024',
    kind: { en: 'Dashboard', pt: 'Dashboard' },
    cover: 'suindara-dashboard',
    label: '#daa421',
    en: {
      title: 'Suindara: Dashboard',
      subtitle: 'Giving program leads a live, readable picture of Cerrado conservation',
      client: 'Instituto Cerrados',
      role: 'Product Designer',
      services: 'Intranet, dashboard, software',
      tools: 'Figma, dashboard design, data visualisation',
      overview: [
        'The app solved reporting for people on the ground. But Instituto Cerrados also needed a way for administrators to see the whole picture: how many territories were registered, how many incidents were coming in, and whether conservation actions were actually happening.',
      ],
      discovery: [
        'Different audience, different job. Field users need speed. Administrators need a clear, trustworthy overview to support decisions, funding conversations and reporting to partners. The work was designing both from the same visual system while keeping their needs separate.',
      ],
      solution: [
        'I designed a dashboard that brings protected territories, real-time heat source detections, total engaged users and completed mitigation actions into a single administrative view. The goal was to turn raw monitoring data into something a non-technical programme lead could read at a glance and act on.',
      ],
      result: [
        'Administrators now have a live, centralised view of conservation activity across the programme, supporting faster response and clearer reporting on impact over time.',
      ],
    },
    pt: {
      title: 'Suindara: Dashboard',
      subtitle: 'Uma visão viva e legível da conservação do Cerrado para quem coordena o programa',
      client: 'Instituto Cerrados',
      role: 'Product Designer',
      services: 'Intranet, dashboard, software',
      tools: 'Figma, design de dashboard, visualização de dados',
      overview: [
        'O app resolveu os registros para quem está em campo. Mas o Instituto Cerrados também precisava que os administradores enxergassem o quadro completo: quantos territórios estavam cadastrados, quantas ocorrências chegavam e se as ações de conservação estavam de fato acontecendo.',
      ],
      discovery: [
        'Outro público, outra tarefa. Quem está em campo precisa de velocidade. Quem administra precisa de uma visão clara e confiável para apoiar decisões, conversas com financiadores e relatórios para parceiros. O trabalho foi desenhar os dois a partir do mesmo sistema visual, respeitando as necessidades de cada um.',
      ],
      solution: [
        'Desenhei um dashboard que reúne territórios protegidos, focos de calor detectados em tempo real, total de usuários engajados e ações de mitigação realizadas numa única visão administrativa. O objetivo era transformar dados brutos de monitoramento em algo que uma coordenação sem perfil técnico conseguisse ler de relance e usar para agir.',
      ],
      result: [
        'Os administradores agora têm uma visão centralizada e ao vivo das ações de conservação em todo o programa, o que acelera a resposta e deixa mais claros os relatórios de impacto ao longo do tempo.',
      ],
    },
  },
  {
    slug: 'e-statis',
    coverImage: 'covers/e-statis.webp',
    cat: 'BRL-012',
    year: '2022',
    kind: { en: 'App prototype', pt: 'Protótipo de app' },
    cover: 'e-statis',
    label: '#f2f229',
    en: {
      title: 'e-Statis',
      subtitle: 'Every e-sports league, across every game, in one place',
      client: 'Academic project (CEUB)',
      role: 'Project Manager, UX Designer',
      services: 'UX/UI design, mobile design',
      tools: 'Figma, usability testing, brand identity design, user surveys',
      overview: [
        'E-sports fandom was growing fast, but unlike traditional sports, there was no single place to follow it. A football fan can track every league and team from one app. An e-sports fan following several games had to jump between separate platforms, one per title, with no unified view of what was happening across the scene.',
      ],
      discovery: [
        'Before designing anything, we surveyed 20 people to test whether this was a problem worth solving, and what information they’d want if it was. We wanted to find out early if our assumption was wrong.',
      ],
      solution: [
        'I led brand strategy, usability testing and prototyping for e-Statis, a navigable app prototype that brings every championship, across every game, into one experience. Usability testing surfaced something we hadn’t assumed: people wanted leagues front and centre, before the games themselves. They followed leagues the same way they already followed traditional sports, and only then cared which title was being played. That one insight reshaped the information hierarchy of the whole app: leagues first, games as a layer underneath.',
      ],
      result: [
        'e-Statis won Best Digital Project of the Semester at CEUB. The most important decision in the project, leagues first, came from a test result we didn’t expect.',
      ],
    },
    pt: {
      title: 'e-Statis',
      subtitle: 'Todas as ligas de e-sports, de todos os jogos, num só lugar',
      client: 'Projeto acadêmico (CEUB)',
      role: 'Gerente de Projeto, UX Designer',
      services: 'UX/UI design, design mobile',
      tools: 'Figma, testes de usabilidade, identidade visual, pesquisas com usuários',
      overview: [
        'O público de e-sports crescia rápido, mas, ao contrário dos esportes tradicionais, não havia um lugar único para acompanhar tudo. Um torcedor de futebol segue todas as ligas e times num só app. Quem acompanhava vários jogos de e-sports precisava pular entre plataformas separadas, uma por título, sem uma visão unificada da cena.',
      ],
      discovery: [
        'Antes de desenhar qualquer coisa, fizemos uma pesquisa com 20 pessoas para testar se o problema valia ser resolvido e que informações elas queriam, caso valesse. Queríamos descobrir cedo se nossa hipótese estava errada.',
      ],
      solution: [
        'Liderei a estratégia de marca, os testes de usabilidade e a prototipação do e-Statis, um protótipo navegável que reúne todos os campeonatos, de todos os jogos, numa única experiência. Os testes revelaram algo que não tínhamos previsto: as pessoas queriam as ligas em destaque, antes dos jogos. Elas acompanhavam ligas do mesmo jeito que já acompanhavam esportes tradicionais, e só depois se importavam com qual título estava sendo jogado. Esse insight reorganizou a hierarquia de informação do app inteiro: ligas primeiro, jogos como uma camada abaixo.',
      ],
      result: [
        'O e-Statis venceu o prêmio de Melhor Projeto Digital do Semestre no CEUB. A decisão mais importante do projeto, ligas primeiro, veio de um resultado de teste que não esperávamos.',
      ],
    },
  },
];

type Img = { src: string; w: number; h: number; video?: string; alt?: Record<Lang, string> };
type ImageSet = { hero: Img; overview: Img[]; discovery: Img[]; solution: Img[]; result: Img[] };

export function projectImages(slug: string): ImageSet {
  return (images as Record<string, ImageSet>)[slug];
}
