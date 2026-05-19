export const whatsappNumber = '5514996295522';

export const whatsappMessage =
  'Olá, Almeida Advogados. Gostaria de conversar sobre atendimento jurídico empresarial.';

export const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  whatsappMessage,
)}`;

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Especialidade', href: '#especialidade' },
  { label: 'Blog', href: '#blog' },
  { label: 'Visite-nos', href: '#localizacao' },
];

export const locationInfo = {
  label: 'Visite-nos',
  title: 'Atendimento presencial em ponto central de Marília.',
  description:
    'Endereço real usado como referência inicial para demonstrar a integração com mapa, rotas e uma apresentação visual da fachada do escritório.',
  addressName: 'Prefeitura Municipal de Marília',
  addressLines: ['Rua Bahia, 40 - Centro', 'Marília - SP, 17501-900'],
  coordinates: {
    lat: -22.21926,
    lng: -49.94627,
  },
  mapsQuery: 'Rua Bahia 40 Centro Marilia SP',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Rua%20Bahia%2040%20Centro%20Marilia%20SP',
  gallery: [
    {
      src: '/location-facade-mock.svg',
      alt: 'Fachada mockada de um escritório jurídico em esquina urbana',
      caption: 'Fachada institucional',
    },
    {
      src: '/location-reception-mock.svg',
      alt: 'Recepção mockada de uma agência de advogados',
      caption: 'Recepção para clientes',
    },
    {
      src: '/location-street-mock.svg',
      alt: 'Rua central mockada com entrada de escritório de advocacia',
      caption: 'Acesso pela região central',
    },
  ],
};

export const officeStats = [
  { value: 'Atuação', label: 'consultiva e preventiva' },
  { value: 'Empresas', label: 'em fases de crescimento' },
  { value: 'Estratégia', label: 'contratual e societária' },
];

export const attorneys = [
  {
    name: 'Mariana Almeida',
    role: 'Sócia fundadora',
    focus: 'Direito empresarial, contratos e estruturação societária.',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=82',
  },
  {
    name: 'Rafael Torres',
    role: 'Consultivo tributário',
    focus: 'Planejamento fiscal, riscos regulatórios e rotinas preventivas.',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=82',
  },
  {
    name: 'Helena Prado',
    role: 'Proteção de dados',
    focus: 'LGPD, governança digital e políticas internas para negócios.',
    image:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=82',
  },
];

export const specialties = [
  {
    title: 'Empresarial e Societário',
    text: 'Apoio em reorganizações, acordos entre sócios, governança e decisões jurídicas de crescimento.',
  },
  {
    title: 'Contratos Estratégicos',
    text: 'Elaboração e revisão de contratos com foco em clareza, alocação de risco e previsibilidade.',
  },
  {
    title: 'Tributário Consultivo',
    text: 'Análise preventiva de impactos fiscais, rotinas de conformidade e suporte a decisões empresariais.',
  },
  {
    title: 'Trabalhista Empresarial',
    text: 'Orientação para relações de trabalho, políticas internas e redução de exposição em rotinas operacionais.',
  },
  {
    title: 'LGPD e Direito Digital',
    text: 'Estruturação de documentos, fluxos e práticas de privacidade compatíveis com a operação da empresa.',
  },
  {
    title: 'Planejamento Patrimonial',
    text: 'Soluções jurídicas para proteção, sucessão e organização patrimonial de sócios e grupos familiares.',
  },
];

export const articles = [
  {
    slug: 'contratos-empresariais',
    title: 'Contratos empresariais que reduzem ruído antes da crise',
    author: 'Mariana Almeida',
    date: '12 maio 2026',
    readTime: '5 min',
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=82',
    summary:
      'Como cláusulas objetivas e rituais de revisão protegem relações comerciais sem travar a operação.',
    body: [
      'Contratos bons não são peças decorativas. Eles organizam expectativas, definem responsabilidades e reduzem dúvidas quando a relação comercial passa por pressão.',
      'Na prática empresarial, o ganho está em transformar riscos previsíveis em regras claras: prazos, obrigações, hipóteses de rescisão, confidencialidade, reajustes e solução de conflitos.',
      'A revisão periódica também importa. Um contrato alinhado ao tamanho atual da empresa evita que documentos antigos continuem guiando operações que já mudaram.',
    ],
  },
  {
    slug: 'lgpd-governanca',
    title: 'LGPD como rotina de governança, não como documento isolado',
    author: 'Helena Prado',
    date: '7 maio 2026',
    readTime: '4 min',
    image:
      'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=1000&q=82',
    summary:
      'Privacidade se sustenta melhor quando processos, responsabilidades e evidências caminham juntos.',
    body: [
      'A adequação à LGPD não termina em políticas publicadas. Ela depende de decisões internas, registros, treinamento e revisão dos fluxos de dados.',
      'Empresas maduras tratam privacidade como governança: sabem quais dados coletam, por que coletam, quem acessa e por quanto tempo mantêm cada informação.',
      'Esse olhar reduz improvisos e ajuda a responder incidentes, solicitações de titulares e análises de fornecedores com mais segurança.',
    ],
  },
  {
    slug: 'tributario-preventivo',
    title: 'Tributário preventivo nas decisões de expansão',
    author: 'Rafael Torres',
    date: '29 abril 2026',
    readTime: '6 min',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=82',
    summary:
      'Antes de abrir novas frentes, a análise fiscal ajuda a escolher caminhos com maior previsibilidade.',
    body: [
      'Expansão costuma envolver novos contratos, estados, fornecedores, produtos e estruturas societárias. Cada movimento pode alterar a leitura tributária da operação.',
      'A análise preventiva permite comparar cenários antes do compromisso financeiro e documental estar fechado.',
      'O objetivo não é prometer economia, mas dar base jurídica para decisões empresariais com riscos conhecidos e documentados.',
    ],
  },
];
