export const SITE = {
  name: 'Teleprompter Rio',
  domain: 'https://teleprompterrio.com.br',
  phoneRaw: '+5521965910574',
  phoneDisplay: '(21) 96591-0574',
  instagram: 'https://www.instagram.com/teleprompterrio/',
  city: 'Rio de Janeiro',
  region: 'RJ',
  areaServed: [
    'Rio de Janeiro',
    'Barra da Tijuca',
    'Zona Sul',
    'Centro',
    'Niterói',
    'Região Metropolitana do Rio de Janeiro',
  ],
  logoUrl: 'https://teleprompterrio.com.br/images/brand/Ativo-1-768x127.png',
};

export function waLink(message: string): string {
  return `https://wa.me/5521965910574?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  idealFor: string;
  included: string[];
  image: string;
  imageAlt: string;
  waMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: '/teleprompter-presidencial/',
    title: 'Teleprompter Presidencial no Rio de Janeiro',
    shortTitle: 'Teleprompter Presidencial',
    summary:
      'Dois espelhos sobre hastes finas na frente do púlpito. O palestrante lê com naturalidade enquanto olha para a plateia.',
    idealFor: 'Convenções corporativas e discursos em plenária.',
    included: [
      'Par de hastes discretas com vidro divisor óptico',
      'Dois monitores Full HD de alto brilho na base',
      'Operador presencial acompanhando o ritmo da fala',
      'Montagem antecipada com passagem de texto junto ao orador',
    ],
    image: '/images/portfolio/evento-03.webp',
    imageAlt: 'Teleprompter profissional montado em palco de evento no Rio de Janeiro',
    waMessage: 'Olá! Gostaria de orçamento para Teleprompter Presidencial no Rio de Janeiro.',
  },
  {
    slug: '/teleprompter-de-chao/',
    title: 'Teleprompter de Chão (Dog House / Retorno)',
    shortTitle: 'Teleprompter de Chão',
    summary:
      'Monitores Full HD em gabinete baixo na boca de cena. Ideal para palcos abertos onde o apresentador ou cantor se movimenta.',
    idealFor: 'Shows musicais ao vivo e apresentadores de palco.',
    included: [
      'Gabinete angulado de chão sem hastes na linha do rosto',
      'Leitura nítida mesmo sob iluminação pesada de palco',
      'Operação ao vivo para setlists e marcações de roteiro',
      'Transporte com passagem limpa de cabos e retirada inclusa',
    ],
    image: '/images/portfolio/evento-01.webp',
    imageAlt: 'Sistema de teleprompter profissional montado em estúdio no Rio de Janeiro',
    waMessage: 'Olá! Preciso de orçamento para Teleprompter de Chão (Dog House) no Rio de Janeiro.',
  },
  {
    slug: '/teleprompter-para-gravacao/',
    title: 'Teleprompter para Câmera e Gravação',
    shortTitle: 'Teleprompter para Câmera',
    summary:
      'Espelho 70/30 acoplado direto na lente da câmera. Reduz regravações e mantém o olhar firme na objetiva.',
    idealFor: 'Comerciais de TV e vídeos corporativos em estúdio.',
    included: [
      'Espelho óptico acoplado à lente sem perda de nitidez',
      'Compatível com câmeras cinema, DSLR, mirrorless e ARRI Trinity (360°)',
      'Tripé fluido profissional com monitor Full HD dedicado',
      'Operador ajusta velocidade e edita falas entre takes',
    ],
    image: '/images/portfolio/evento-02.webp',
    imageAlt: 'Teleprompter acoplado em câmera durante gravação comercial em estúdio no Rio',
    waMessage: 'Olá! Quero orçamento de Teleprompter para Gravação com Câmera no Rio de Janeiro.',
  },
  {
    slug: '/operador-de-teleprompter/',
    title: 'Operador de Teleprompter Especializado',
    shortTitle: 'Operador Especializado',
    summary:
      'Todo kit vai com técnico presencial. Quem fala não segura controle remoto nem fica preso a velocidade fixa.',
    idealFor: 'Produções com alterações de última hora e transmissão ao vivo.',
    included: [
      'Acompanhamento humano do ritmo e das pausas do orador',
      'Edição de texto em segundos direto no set ou backstage',
      'Formatação de fonte e marcações individuais por speaker',
      'Presença integral desde a montagem até o fim da diária',
    ],
    image: '/images/portfolio/evento-04.webp',
    imageAlt: 'Câmera com teleprompter e monitor de retorno em set de gravação profissional',
    waMessage: 'Olá! Preciso de teleprompter com operador para meu evento ou gravação.',
  },
];

export const PORTFOLIO_ITEMS = [
  {
    src: '/images/portfolio/evento-02.webp',
    alt: 'Gravação comercial em estúdio com teleprompter acoplado à câmera de cinema',
    context: 'Comercial e TV',
    caption: 'Teleprompter de câmera em set comercial com retorno de vídeo.',
  },
  {
    src: '/images/portfolio/evento-03.webp',
    alt: 'Teleprompter em tripé dolly diante de palco iluminado no Rio de Janeiro',
    context: 'Programa Musical',
    caption: 'Operação ao vivo com tripé dolly em palco de transmissão.',
  },
  {
    src: '/images/portfolio/evento-01.webp',
    alt: 'Teleprompter montado com câmera mirrorless e monitor Full HD em estúdio',
    context: 'Estúdio RJ',
    caption: 'Kit completo com monitor Full HD e espelho óptico acoplado.',
  },
  {
    src: '/images/portfolio/evento-04.webp',
    alt: 'Set culinário com câmera, monitor superior e teleprompter calibrado',
    context: 'Produção em Locação',
    caption: 'Setup compacto para gravações ágeis em locação.',
  },
  {
    src: '/images/portfolio/evento-05.webp',
    alt: 'Operação de teleprompter nos bastidores de produção audiovisual no Rio',
    context: 'Bastidores ao Vivo',
    caption: 'Controle de velocidade e ajustes de roteiro em tempo real.',
  },
  {
    src: '/images/portfolio/evento-06.webp',
    alt: 'Montagem de teleprompter para apresentação corporativa no Rio de Janeiro',
    context: 'Evento Corporativo',
    caption: 'Montagem discreta com cabeamento limpo antes da abertura.',
  },
];

export const HOME_FAQS = [
  {
    q: 'O aluguel de teleprompter já inclui operador e entrega no local?',
    a: 'Sim. Todos os kits da Teleprompter Rio incluem entrega e retirada no endereço do evento ou estúdio, montagem antecipada, tripé, monitores Full HD e operador técnico durante toda a diária.',
  },
  {
    q: 'Qual a diferença entre teleprompter presidencial, de chão e de câmera?',
    a: 'O presidencial usa dois espelhos discretos em hastes finas para discursos em palco olhando para a plateia. O de chão (dog house) fica apoiado no piso como retorno para shows. O de câmera vai acoplado à lente para gravações olhando direto na objetiva.',
  },
  {
    q: 'O operador acompanha mudanças no roteiro durante o evento ou gravação?',
    a: 'Sim. O operador segue o ritmo natural da fala do orador e edita textos ou altera a ordem das falas em tempo real entre takes ou antes de cada palestra.',
  },
  {
    q: 'Quais regiões do Rio de Janeiro vocês atendem?',
    a: 'Atendemos toda a capital (Barra da Tijuca, Zona Sul, Centro, Zona Norte e Zona Oeste), além de Niterói e Região Metropolitana.',
  },
  {
    q: 'Com quanta antecedência devo reservar o equipamento?',
    a: 'Recomendamos reservar assim que a data estiver fechada para garantir disponibilidade da equipe. Para demandas urgentes no Rio, consulte nossa agenda pelo WhatsApp.',
  },
  {
    q: 'Como é calculado o orçamento da locação?',
    a: 'O valor depende do modelo escolhido (câmera, chão ou presidencial), quantidade de pontos de leitura, duração da diária e região de entrega. Pelo WhatsApp enviamos a cotação exata em poucos minutos.',
  },
];
