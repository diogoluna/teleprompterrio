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
      'Espelhos discretos sobre hastes finas em frente ao púlpito ou palco, permitindo que o palestrante olhe diretamente para a plateia sem baixar a cabeça.',
    idealFor: 'Convenções corporativas, congressos, palestras, discursos institucionais e cerimônias.',
    included: [
      'Par de hastes com espelho divisor óptico discreto',
      'Monitores Full HD de alto brilho na base',
      'Operador experiente acompanhando o ritmo da fala ao vivo',
      'Montagem antecipada, teste e ensaio com o palestrante',
    ],
    image: '/images/portfolio/evento-03.webp',
    imageAlt: 'Teleprompter profissional montado em palco de evento e programa musical no Rio de Janeiro',
    waMessage: 'Olá! Gostaria de orçamento para Teleprompter Presidencial no Rio de Janeiro.',
  },
  {
    slug: '/teleprompter-de-chao/',
    title: 'Teleprompter de Chão (Dog House / Retorno)',
    shortTitle: 'Teleprompter de Chão',
    summary:
      'Monitores Full HD em gabinete angulado de chão (estilo dog house) para palcos, shows musicais, teatros e apresentadores em movimento.',
    idealFor: 'Shows ao vivo, festivais, gravações musicais, apresentadores de palco e painéis.',
    included: [
      'Monitores Full HD em gabinete discreto de chão',
      'Leitura limpa mesmo sob iluminação intensa de palco',
      'Operação ao vivo para letras, roteiros e marcações de tempo',
      'Transporte, passagem de cabos e desmontagem inclusos',
    ],
    image: '/images/portfolio/evento-01.webp',
    imageAlt: 'Sistema de teleprompter profissional preparado em estúdio no Rio de Janeiro',
    waMessage: 'Olá! Preciso de orçamento para Teleprompter de Chão (Dog House) no Rio de Janeiro.',
  },
  {
    slug: '/teleprompter-para-gravacao/',
    title: 'Teleprompter para Câmera e Gravação',
    shortTitle: 'Teleprompter para Câmera',
    summary:
      'Montagem acoplada à câmera (DSLR, mirrorless ou cinema) com espelho 70/30 e operador dedicado para gravações contínuas sem cortes desnecessários.',
    idealFor: 'Vídeos institucionais, comerciais de TV, cursos, podcasts, YouTube e redes sociais.',
    included: [
      'Espelho óptico acoplado à lente sem perda de nitidez',
      'Compatível com câmeras cinema, broadcast, DSLR e mirrorless',
      'Tripé profissional fluido e monitor Full HD de leitura',
      'Operador ajusta velocidade e alterações de texto na hora',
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
      'Em todos os nossos kits, um operador técnico acompanha a gravação ou evento presencialmente, controlando o fluxo do texto no ritmo exato de quem fala.',
    idealFor: 'Produções com mudanças de roteiro de última hora, múltiplos palestrantes e transmissões ao vivo.',
    included: [
      'Acompanhamento orgânico do ritmo, pausas e ênfases do orador',
      'Edição instantânea de texto entre takes ou durante o evento',
      'Formatação de fonte, contraste e marcações por speaker',
      'Suporte técnico desde a passagem de som/luz até o fim da diária',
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
    context: 'Comercial e TV · Estúdio',
    caption: 'Teleprompter de câmera em set comercial com retorno de vídeo.',
  },
  {
    src: '/images/portfolio/evento-03.webp',
    alt: 'Teleprompter em tripé dolly diante de palco iluminado no Rio de Janeiro',
    context: 'Programa Musical · Palco',
    caption: 'Operação ao vivo com tripé dolly em palco de transmissão.',
  },
  {
    src: '/images/portfolio/evento-01.webp',
    alt: 'Teleprompter montado com câmera mirrorless e monitor Full HD em estúdio',
    context: 'Estúdio · Gravação Corporativa',
    caption: 'Kit completo com monitor Full HD e espelho óptico acoplado.',
  },
  {
    src: '/images/portfolio/evento-04.webp',
    alt: 'Set culinário com câmera, monitor superior e teleprompter calibrado',
    context: 'Produção Audiovisual · RJ',
    caption: 'Setup compacto para gravações ágeis em locação.',
  },
  {
    src: '/images/portfolio/evento-05.webp',
    alt: 'Operação de teleprompter nos bastidores de produção audiovisual no Rio',
    context: 'Bastidores · Operação ao Vivo',
    caption: 'Controle de velocidade e ajustes de roteiro em tempo real.',
  },
  {
    src: '/images/portfolio/evento-06.webp',
    alt: 'Montagem de teleprompter para apresentação corporativa no Rio de Janeiro',
    context: 'Evento Corporativo · RJ',
    caption: 'Montagem discreta, cabeamento limpo e teste antes da abertura.',
  },
];

export const HOME_FAQS = [
  {
    q: 'O aluguel de teleprompter já inclui operador, entrega e montagem?',
    a: 'Sim. Todos os kits da Teleprompter Rio incluem entrega e retirada no local, montagem antecipada, tripé, monitores Full HD e operador técnico acompanhando toda a diária.',
  },
  {
    q: 'Qual a diferença entre teleprompter presidencial, de chão e de câmera?',
    a: 'O presidencial usa espelhos discretos em hastes finas para discursos em palco olhando para a plateia. O de chão (dog house) fica apoiado no piso como retorno para shows e apresentadores em movimento. O de câmera vai acoplado à lente para gravações em vídeo olhando direto para a câmera.',
  },
  {
    q: 'O operador acompanha mudanças no roteiro durante o evento ou gravação?',
    a: 'Sim. O operador ajusta a velocidade conforme o ritmo natural da fala do orador e pode editar textos, destaques ou ordem de falas em tempo real entre takes ou antes de cada palestra.',
  },
  {
    q: 'Quais regiões do Rio de Janeiro vocês atendem?',
    a: 'Atendemos toda a cidade do Rio de Janeiro (Barra da Tijuca, Zona Sul, Centro, Zona Norte e Zona Oeste), Niterói e Região Metropolitana.',
  },
  {
    q: 'Com quanta antecedência devo reservar o teleprompter?',
    a: 'Recomendamos reservar assim que tiver a data confirmada, especialmente para eventos corporativos e convenções. Também atendemos demandas urgentes no Rio conforme disponibilidade da equipe.',
  },
  {
    q: 'Como funciona o orçamento de aluguel de teleprompter?',
    a: 'O valor varia conforme o tipo de kit (câmera, presidencial ou chão), quantidade de pontos/telas, local e duração da diária. Pelo WhatsApp ou formulário abaixo respondemos rapidamente com a indicação exata para o seu cenário.',
  },
];
