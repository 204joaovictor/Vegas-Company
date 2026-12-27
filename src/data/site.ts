// Conteúdo do site. Todo texto comercial vem do site original da Vegas
// (ver docs/engenharia-reversa.md). Não acrescente números ou depoimentos sem confirmação.

export const whatsapp = '5563992670081';

export const mensagens = {
  geral: 'Olá! Quero conversar sobre os serviços e planos da Vegas Company.',
  projeto: 'Olá! Quero conversar com a Vegas sobre meu projeto.',
  eventos: 'Olá! Quero saber mais sobre cobertura de eventos com a Vegas.',
  trabalhos: 'Olá! Vi os trabalhos no site e quero conversar com a Vegas sobre meu projeto.',
} as const;

export const linkWhatsapp = (texto: string) =>
  `https://wa.me/${whatsapp}?text=${encodeURIComponent(texto)}`;

export const instagram = 'https://www.instagram.com/vegascompany.com.br/';

export const menu = [
  { nome: 'Trabalhos', href: '/trabalhos/' },
  { nome: 'Serviços', href: '/servicos/' },
  { nome: 'Eventos', href: '/eventos/' },
  { nome: 'A Vegas', href: '/sobre/' },
] as const;

export const menuRodape = [
  { nome: 'Trabalhos', href: '/trabalhos/' },
  { nome: 'Fotografia de produto', href: '/trabalhos/#fotografia' },
  { nome: 'Serviços', href: '/servicos/' },
  { nome: 'Método ADV', href: '/servicos/#metodo' },
  { nome: 'Eventos', href: '/eventos/' },
  { nome: 'Equipe', href: '/sobre/' },
  { nome: 'Resultados', href: '/sobre/#resultados' },
  { nome: 'Contato', href: '/contato/' },
] as const;

export interface Servico { nome: string; descricao: string }
export interface GrupoServicos { id: string; nome: string; itens: Servico[] }

export const servicos: GrupoServicos[] = [
  {
    id: 'estrategia-e-gestao',
    nome: 'Estratégia e gestão',
    itens: [
      { nome: 'Assessoria estratégica', descricao: 'Posicionamento, ações sazonais e orientação comercial.' },
      { nome: 'Gestão de redes sociais', descricao: 'Calendário, publicação, Stories e métricas.' },
      { nome: 'Tráfego pago', descricao: 'Planejamento, segmentação e otimização de campanhas.' },
      { nome: 'Consultoria estratégica', descricao: 'Direcionamento para definir prioridades antes de investir.' },
    ],
  },
  {
    id: 'producao-de-conteudo',
    nome: 'Produção de conteúdo',
    itens: [
      { nome: 'Produção audiovisual', descricao: 'Roteiro, direção, captação e edição de vídeos.' },
      { nome: 'Design e fotografia', descricao: 'Peças gráficas e imagens alinhadas à marca.' },
    ],
  },
];

export const metodo = [
  { nome: 'Atração', descricao: 'Vídeos e criativos despertam o interesse do público certo.' },
  { nome: 'Direção', descricao: 'O perfil e os links ajudam o público a encontrar o próximo passo.' },
  { nome: 'Vendas', descricao: 'O interessado chega ao atendimento e à oferta com um caminho claro.' },
];

export const perguntas = [
  { pergunta: 'Como começamos?', resposta: 'Alinhamos os objetivos da sua empresa e definimos as frentes de marketing para o momento atual.' },
  { pergunta: 'Como aprovo o conteúdo?', resposta: 'Enviamos um calendário com a prévia do feed, as legendas e os links dos Reels. O agendamento vem depois dos ajustes e da aprovação.' },
  { pergunta: 'Como acompanho os resultados?', resposta: 'A gestão de redes inclui análise de métricas e reuniões estratégicas a cada 30 dias.' },
];

// Números publicados pela Vegas no site original. Fonte e período: a confirmar com a empresa.
export const resultados = {
  faturamento: { valor: 7_900_000, legenda: 'Faturamento dos nossos clientes em 2026.' },
  visualizacoes: { valor: 4_500_000, legenda: 'Visualizações acumuladas para clientes em 2026.' },
  depoimento: {
    texto: 'Essa parceria tem sido muito positiva e tem contribuído para o crescimento da nossa empresa.',
    autor: 'Layane',
    empresa: 'Ronã Contadores',
  },
};

export const entregasEvento = [
  { nome: 'Vídeo oficial (aftermovie)', descricao: 'Um Reel dinâmico que reúne os melhores momentos do evento.' },
  { nome: 'Cobertura fotográfica', descricao: 'Registros dos principais acontecimentos, participantes, atrações e detalhes.' },
  { nome: 'Stories em tempo real', descricao: 'Captação e publicação durante o evento para manter o público conectado.' },
];

export const assuntos = [
  { id: 'time', nome: 'Um time de marketing', mensagem: 'Quero conversar sobre ter a Vegas como meu time de marketing.' },
  { id: 'conteudo', nome: 'Produção de conteúdo', mensagem: 'Quero conversar sobre produção de conteúdo.' },
  { id: 'eventos', nome: 'Cobertura de eventos', mensagem: 'Quero saber mais sobre cobertura de eventos.' },
] as const;
