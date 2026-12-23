// Todos os textos do site ficam aqui. Edite apenas este arquivo.

export const content = {
  meta: {
    title: 'Isa Oliveira | Musicista',
    description:
      'A história musical de Isa Oliveira: estudante de cello e violão, amante de instrumentos de cordas.',
    ogTitle: 'isa.strings | Musicista',
    ogDescription: 'Um arquivo vivo da trajetória musical de Isa Oliveira.',
  },

  site: {
    name: 'isa.strings',
    wordmarkLabel: 'isa.strings, início',
    instagramUrl: 'https://www.instagram.com/isa.strings/',
    instagramHandle: '@isa.strings',
    instagramLabel: 'Instagram de isa.strings',
    youtubeUrl: 'https://www.youtube.com/@AquelaDasCordas-Isa',
  },

  header: {
    navLabel: 'Navegação principal',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    links: [
      { href: '#trajetoria', label: 'Trajetória' },
      { href: '#instrumentos', label: 'Instrumentos' },
      { href: '#videos', label: 'Vídeos' },
      { href: '#pedidos', label: 'Peça uma música' },
    ],
  },

  hero: {
    eyebrow: 'Aquela das cordas',
    title: 'Estudante de cello & violão. Amante de instrumentos de cordas.',
    description:
      'Em formação no Conservatório de Cubatão, estudante de cello e membro do Grupo Stacatto, da Camerata Jovem Santista e da Orquestra Lana de Castro.',
    primaryButton: 'Conheça minha trajetória',
    secondaryButton: 'Assistir vídeos',
    portraitLabel: 'Espaço reservado para foto de Isa Oliveira',
    portraitAlt: 'Isa Oliveira com um instrumento de cordas',
    placeholderText: ['cordas', 'em movimento'],
    scrollPrompt: 'explorar',
  },

  timeline: {
    eyebrow: '01 / minha história',
    title: 'Minha trajetória',
    description:
      'Uma linha do tempo em construção: os detalhes, memórias e registros vão sendo adicionados conforme a história continua.',
    entryTitle: 'Início com {instrument}',
    entryDescription:
      'Marco inicial registrado. Os detalhes desta fase serão adicionados em breve.',
  },

  instruments: {
    eyebrow: '02 / instrumentos',
    title: 'Oito encontros com as cordas.',
    since: 'desde',
    detailsLabel: 'Ver detalhes sobre {instrument}',
    items: [
      { id: 'violao', name: 'Violão', startedIn: '2017', status: 'Ativo', relationship: 'Em estudo no Conservatório de Cubatão.' },
      { id: 'ukulele', name: 'Ukulele', startedIn: '2018', status: 'Eventual / hobby', relationship: 'Presença leve e afetiva na trajetória.' },
      { id: 'violino', name: 'Violino', startedIn: '2020', status: 'Eventual / hobby', relationship: 'Exploração entre as cordas friccionadas.' },
      { id: 'baixo', name: 'Baixo', startedIn: '2022', status: 'Eventual / hobby', relationship: 'Uma nova perspectiva para escutar conjuntos.' },
      { id: 'guitarra', name: 'Guitarra', startedIn: '2023', status: 'Eventual / hobby', relationship: 'Mais uma textura no universo das cordas.' },
      { id: 'viola-de-arco', name: 'Viola de arco', startedIn: '2023', status: 'Eventual / hobby', relationship: 'Descoberta dentro da família das cordas de arco.' },
      { id: 'cello', name: 'Cello', startedIn: '2024', status: 'Ativo', relationship: 'Em estudo com aulas particulares.' },
      { id: 'viola-caipira', name: 'Viola caipira', startedIn: '2026', status: 'Eventual / hobby', relationship: 'O encontro mais recente da trajetória.' },
    ] as const,
  },

  groups: {
    eyebrow: '03 / grupos e projetos',
    title: 'Música também é encontro.',
    upcoming: 'em breve',
    items: [
      { name: 'Grupo Stacatto', period: 'desde 2024', instrument: 'Violão', description: 'Grupo de violão.' },
      { name: 'Camerata Jovem Santista', period: 'desde 2026', instrument: 'Cello', description: 'Atuação com cello.' },
      { name: 'Orquestra Lana de Castro', period: 'desde 2026', instrument: 'Cello', description: 'Chefe de naipe de cello.' },
    ] as { name: string; period: string; instrument: string; description: string; upcoming?: boolean }[],
  },

  currentActivities: [
    { label: 'Formação', value: 'Conservatório de Cubatão', detail: 'Violão | 2026 - 2031' },
    { label: 'Estudo', value: 'Cello', detail: 'Aulas particulares' },
    { label: 'Palco', value: 'Grupo Stacatto', detail: 'Violão | desde 2024' },
    { label: 'Orquestra', value: 'Camerata Jovem Santista', detail: 'Cello | desde 2026' },
    { label: 'Orquestra', value: 'Orquestra Lana de Castro', detail: 'Chefe de naipe de cello | desde 2026' },
  ],

  presentations: {
    eyebrow: '03 / apresentações',
    title: 'Palcos, encontros e apresentações.',
    description: 'Registros de apresentações que fazem parte da trajetória.',
    filterLabel: 'Filtrar apresentações por ano',
    firstYear: 2017,
    yearCount: 10,
    defaultYear: 2026,
    imagePlaceholder: ['imagem', 'em breve'],
    dateTemplate: '{month} de {year}',
    withGroup: 'Com {group}',
    empty: 'Em breve apresentações de {year}.',
  },

  videos: {
    eyebrow: '04 / meus vídeos',
    title: 'Registros para ouvir e rever.',
    description: 'Covers, estudos e momentos guardados no canal Aquela Das Cordas.',
    searchLabel: 'Buscar no canal',
    searchPlaceholder: 'Canon, cello, violão...',
    searchButton: 'Buscar vídeos',
    previousPage: 'Cinco vídeos anteriores',
    nextPage: 'Próximos cinco vídeos',
    loading: 'Buscando no canal...',
    updateError: 'Não foi possível atualizar os vídeos agora. Exibindo os registros salvos, que podem estar desatualizados.',
    empty: 'Nenhum registro encontrado para esta busca.',
    thumbnailAlt: 'Capa do vídeo {title}',
    instrumentFallback: 'Instrumento a adicionar',
    watch: 'Assistir no YouTube',
    channelLink: 'Visitar canal',
  },

  request: {
    eyebrow: '05 / peça uma música',
    title: 'Qual som você quer ouvir?',
    description: 'Mande uma ideia. O pedido chega para a Isa e pode inspirar um próximo registro.',
    fields: {
      name: 'Nome',
      instagram: 'Instagram',
      instagramPlaceholder: '@seuusuario',
      artist: 'Artista',
      song: 'Música',
      instrument: 'Instrumento',
      instrumentPlaceholder: 'Escolha um instrumento',
      message: 'Observações',
    },
    submit: 'Enviar pedido',
    sending: 'Enviando...',
    success: 'Pedido recebido. Obrigada por compartilhar!',
    errors: {
      required: 'Preencha nome, Instagram, artista, música e instrumento.',
      notConfigured: 'O recebimento de pedidos está sendo configurado.',
      failed: 'Não foi possível enviar agora. Tente novamente.',
    },
    email: {
      noInstagram: 'Não informado',
      noMessage: 'Sem observações.',
    },
  },

  footer: {
    tagline: 'Uma história musical em movimento.',
  },
}

export function format(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''))
}
