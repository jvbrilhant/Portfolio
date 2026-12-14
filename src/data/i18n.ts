import type { Lang } from './projects';

export const ui = {
  en: {
    metaTitle: 'Brilhante: Product Designer & UX/UI Designer',
    metaDescription:
      'João Victor Brilhante is a product designer and UX/UI designer based in Dublin, designing digital products for legacy systems, tight constraints and high stakes.',
    nav: { work: 'Work', shipped: 'Results', about: 'About', services: 'Services', contact: 'Contact' },
    langLabel: 'Ver em português',
    langSide: 'Side A · English. Flip to side B for Portuguese',
    skip: 'Skip to content',
    hero: {
      eyebrow: 'Product Designer · UX/UI Designer',
      lead: 'I design digital products for complex contexts, like legacy banking systems and public platforms with tight deadlines.',
      based: 'Based in Dublin. Working with companies all over the world.',
      avatarAlt: 'Portrait of João Victor Brilhante',
      cta: 'Browse the records',
    },
    work: {
      label: 'Discography',
      title: 'Selected work',
      intro: 'More than 100 projects shipped. Twelve of them are on this shelf. Pick a record.',
      open: 'Open project',
      play: 'Play this record',
      hint: 'Scroll, drag or use the arrows to flip through the records',
      prev: 'Previous record',
      next: 'Next record',
      select: 'Select record',
    },
    strip: ['Product design', 'Design systems', 'UX research', 'Accessibility', 'Prototyping'],
    tracks: {
      title: 'Tracklist',
      side: 'Side A',
      index: 'Tracks',
      names: ['Discography', 'Tracklist', 'Results', 'About', 'Services', 'Contact'],
    },
    shipped: {
      label: 'Liner notes',
      title: 'Results',
      intro: 'Numbers measured after launch, from the projects on this site.',
      stats: [
        { value: '10', unit: 'years', text: 'Making complex ideas feel simple, first in advertising, then fully in product design.' },
        { project: 'design-system', value: '−57%', unit: '', text: 'Wireframe production time at GIM after I built their design system. Seven days down to three.' },
        { project: 'abrace', value: '+47%', unit: '', text: 'Monthly active users for Abrace in the first 3 months after launch (Google Analytics), migrated with zero downtime.' },
        { project: 'bioeconomy-challenge', value: '2', unit: 'weeks', text: 'From contract to live site for the Bioeconomy Challenge, launched at COP30.' },
        { value: '100,000+', unit: '', text: 'Users in 6 months on the new Brasscom website (Google Analytics), after migrating 190 pages, 50+ of them rebuilt.' },
        { project: 'bioeconomia-brasil', value: '4', unit: 'languages', text: 'On Bioeconomia Brasil, Arabic right-to-left included, all designed as first-class.' },
      ],
    },
    about: {
      label: 'About',
      title: 'Hi, I’m João Victor Brilhante.',
      body: [
        'I’ve spent the last ten years figuring out how to make complex ideas feel simple, first in advertising, then fully in product design.',
        'I like the projects people usually find intimidating. A banking dashboard sitting on 100+ legacy products. A nonprofit site losing donors when nobody knows why. The kind of work where you have to dig before you can design anything.',
        'I moved to Dublin to be closer to that kind of challenge, in teams that treat design as more than a final coat of paint. When I’m not in Figma, I’m probably building some automation that saves me time later, or understanding that a feature doesn’t need to be as complicated as everyone thinks.',
      ],
      photoAlt: 'João Victor Brilhante smiling, in a black t-shirt, in front of a plant',
      experience: 'Experience',
      now: 'now',
    },
    services: {
      label: 'Services',
      title: 'What I can do for your team',
      items: [
        { title: 'Product design', text: 'From the messy first conversation to the screen that ships. I like being in the room early.' },
        { title: 'Design systems', text: 'I’ve built more than one from scratch, out of frustration with starting every project from zero. Both are still in use.' },
        { title: 'Research and accessibility', text: 'Usability testing, stakeholder workshops, and WCAG 2.1 accessibility from the first wireframe.' },
        { title: 'Data over guessing', text: 'Google Analytics and Hotjar. I don’t redesign something until I know what’s actually broken.' },
        { title: 'AI in the workflow', text: 'I build automation agents that save hours every month, so more time goes into research and design decisions.' },
        { title: 'Technical enough to ship alone', text: 'WordPress, hosting, DNS, SSL. I don’t need to wait for a developer to get something live.' },
      ],
    },
    contact: {
      label: 'Contact',
      title: 'Let’s work together.',
      email: 'Email',
      phone: 'WhatsApp',
      copy: 'Copy',
      copied: 'Copied',
    },
    footer: { top: 'Back to top', made: 'Designed by João Victor Brilhante' },
    project: {
      back: 'All records',
      client: 'Client',
      role: 'Role',
      year: 'Year',
      services: 'Services',
      tools: 'Tools',
      visit: 'Visit the live site',
      sections: { overview: 'Overview', discovery: 'Discovery', solution: 'Solution', result: 'Result' },
      side: 'Side',
      next: 'Next record',
      zoom: 'Open image',
      reading: 'Reading progress',
      gallery: 'Image viewer',
      close: 'Close',
      prev: 'Previous image',
      nextImage: 'Next image',
      talk: 'Have a project like this?',
      talkCta: 'Get in touch',
    },
  },
  pt: {
    metaTitle: 'Brilhante: Product Designer e UX/UI Designer',
    metaDescription:
      'João Victor Brilhante é product designer e UX/UI designer em Dublin, criando produtos digitais para sistemas legados, prazos apertados e decisões de alto impacto.',
    nav: { work: 'Projetos', shipped: 'Resultados', about: 'Sobre', services: 'Serviços', contact: 'Contato' },
    langLabel: 'View in English',
    langSide: 'Lado B · Português. Vire para o lado A em inglês',
    skip: 'Pular para o conteúdo',
    hero: {
      eyebrow: 'Product Designer · UX/UI Designer',
      lead: 'Desenho produtos digitais para contextos complexos, como sistemas bancários legados e plataformas públicas com prazos curtos.',
      based: 'Moro em Dublin e trabalho com empresas do mundo todo.',
      avatarAlt: 'Retrato de João Victor Brilhante',
      cta: 'Ver os discos',
    },
    work: {
      label: 'Discografia',
      title: 'Projetos selecionados',
      intro: 'Mais de 100 projetos entregues. Doze deles estão nesta prateleira. Escolha um disco.',
      open: 'Abrir projeto',
      play: 'Tocar este disco',
      hint: 'Role, arraste ou use as setas para passar pelos discos',
      prev: 'Disco anterior',
      next: 'Próximo disco',
      select: 'Selecionar disco',
    },
    strip: ['Product design', 'Design systems', 'Pesquisa UX', 'Acessibilidade', 'Prototipação'],
    tracks: {
      title: 'Lista de faixas',
      side: 'Lado A',
      index: 'Faixas',
      names: ['Discografia', 'Faixas', 'Resultados', 'Sobre', 'Serviços', 'Contato'],
    },
    shipped: {
      label: 'Encarte',
      title: 'Resultados',
      intro: 'Números medidos depois do lançamento, dos projetos deste site.',
      stats: [
        { value: '10', unit: 'anos', text: 'Tornando simples ideias complexas, primeiro na publicidade e depois só em product design.' },
        { project: 'design-system', value: '−57%', unit: '', text: 'No tempo de produção de wireframes da GIM depois que criei o design system. De sete dias para três.' },
        { project: 'abrace', value: '+47%', unit: '', text: 'Em usuários ativos mensais da Abrace nos 3 primeiros meses depois do lançamento (Google Analytics), com migração sem nenhum minuto fora do ar.' },
        { project: 'bioeconomy-challenge', value: '2', unit: 'semanas', text: 'Do contrato ao site no ar para o Bioeconomy Challenge, lançado na COP30.' },
        { value: '100.000+', unit: '', text: 'Usuários em 6 meses no novo site da Brasscom (Google Analytics), após migrar 190 páginas, mais de 50 delas reconstruídas.' },
        { project: 'bioeconomia-brasil', value: '4', unit: 'idiomas', text: 'No Bioeconomia Brasil, incluindo o árabe da direita para a esquerda, todos tratados como principais.' },
      ],
    },
    about: {
      label: 'Sobre',
      title: 'Oi, eu sou o João Victor Brilhante.',
      body: [
        'Passei os últimos dez anos descobrindo como fazer ideias complexas parecerem simples, primeiro na publicidade e depois só em product design.',
        'Gosto dos projetos que costumam intimidar as pessoas. Um dashboard bancário apoiado em mais de 100 produtos legados. O site de uma ONG perdendo doadores sem que ninguém saiba por quê. O tipo de trabalho em que é preciso cavar antes de desenhar qualquer coisa.',
        'Me mudei para Dublin para ficar mais perto desse tipo de desafio, em times que tratam design como mais do que uma camada de tinta no final. Quando não estou no Figma, provavelmente estou montando alguma automação que vai me poupar tempo depois, ou entendendo que uma funcionalidade não precisa ser tão complicada quanto todo mundo acha.',
      ],
      photoAlt: 'João Victor Brilhante sorrindo, de camiseta preta, em frente a uma planta',
      experience: 'Experiência',
      now: 'hoje',
    },
    services: {
      label: 'Serviços',
      title: 'O que posso fazer pelo seu time',
      items: [
        { title: 'Product design', text: 'Da primeira conversa confusa até a tela que vai para produção. Gosto de estar na sala desde o começo.' },
        { title: 'Design systems', text: 'Já construí mais de um do zero, cansado de começar cada projeto do nada. Os dois continuam em uso.' },
        { title: 'Pesquisa e acessibilidade', text: 'Testes de usabilidade, workshops com stakeholders e acessibilidade WCAG 2.1 desde o primeiro wireframe.' },
        { title: 'Dados em vez de achismo', text: 'Google Analytics e Hotjar. Não redesenho nada antes de saber o que realmente está quebrado.' },
        { title: 'IA no fluxo de trabalho', text: 'Crio agentes de automação que economizam horas todo mês, e esse tempo vai para pesquisa e decisões de design.' },
        { title: 'Técnico o bastante para publicar sozinho', text: 'WordPress, hospedagem, DNS, SSL. Não preciso esperar um desenvolvedor para colocar algo no ar.' },
      ],
    },
    contact: {
      label: 'Contato',
      title: 'Vamos trabalhar juntos.',
      email: 'E-mail',
      phone: 'WhatsApp',
      copy: 'Copiar',
      copied: 'Copiado',
    },
    footer: { top: 'Voltar ao topo', made: 'Design de João Victor Brilhante' },
    project: {
      back: 'Todos os discos',
      client: 'Cliente',
      role: 'Função',
      year: 'Ano',
      services: 'Serviços',
      tools: 'Ferramentas',
      visit: 'Ver o site no ar',
      sections: { overview: 'Visão geral', discovery: 'Descoberta', solution: 'Solução', result: 'Resultado' },
      side: 'Lado',
      next: 'Próximo disco',
      zoom: 'Ampliar imagem',
      reading: 'Progresso da leitura',
      gallery: 'Visualizador de imagens',
      close: 'Fechar',
      prev: 'Imagem anterior',
      nextImage: 'Próxima imagem',
      talk: 'Tem um projeto parecido?',
      talkCta: 'Fale comigo',
    },
  },
} as const;

export const experience = [
  { company: 'Fóton Informática', role: { en: 'UX/UI Designer', pt: 'UX/UI Designer' }, from: '2025', to: null },
  { company: 'Instituto Cerrados', role: { en: 'Product Design Consultant', pt: 'Product Design Consultant' }, from: '2024', to: '2024' },
  { company: 'GIM Estratégias Digitais', role: { en: 'Junior to Senior Product Designer', pt: 'De Junior a Senior Product Designer' }, from: '2021', to: '2026' },
  { company: { en: 'Independent', pt: 'Independente' }, role: { en: 'Design Consultant', pt: 'Consultor de design' }, from: '2016', to: null },
  { company: 'BRASAS English Course', role: { en: 'English Teacher', pt: 'Professor de inglês' }, from: '2017', to: '2018' },
];

export const contact = {
  email: 'joaobrilho@gmail.com',
  phones: [
    { flag: 'ie', country: { en: 'Ireland', pt: 'Irlanda' }, number: '+353 85 780 4701', href: 'https://wa.me/353857804701' },
    { flag: 'br', country: { en: 'Brazil', pt: 'Brasil' }, number: '+55 61 99391-1956', href: 'https://wa.me/5561993911956' },
  ],
  linkedin: 'https://www.linkedin.com/in/joao-victor-brilhante/',
};

export function t(lang: Lang) {
  return ui[lang];
}

/** Prefix a path with the site base (GitHub Pages serves the site from /Portfolio/). */
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}

export function homePath(lang: Lang) {
  return lang === 'en' ? url('') : url('pt/');
}

export function projectPath(lang: Lang, slug: string) {
  return lang === 'en' ? url(`work/${slug}/`) : url(`pt/work/${slug}/`);
}
