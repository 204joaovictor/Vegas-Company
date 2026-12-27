import type { ImageMetadata } from 'astro';
import rona from '@/assets/trabalhos/rona.webp';
import benlit from '@/assets/trabalhos/benlit.webp';
import vegas from '@/assets/trabalhos/vegas.webp';
import mixBaly from '@/assets/trabalhos/mix-baly.webp';
import brincos from '@/assets/produtos/aureo-brincos.webp';
import colarAzul from '@/assets/produtos/aureo-colar-azul.webp';
import anelPedras from '@/assets/produtos/aureo-anel-pedras.webp';
import pingente from '@/assets/produtos/aureo-pingente-dourado.webp';
import anelVazado from '@/assets/produtos/aureo-anel-vazado.webp';
import colarColorido from '@/assets/produtos/aureo-colar-colorido.webp';
import relogioPulso from '@/assets/produtos/aureo-relogio-pulso.webp';
import relogioEstojo from '@/assets/produtos/aureo-relogio-estojo.webp';
import salada from '@/assets/produtos/cerrado-salada.webp';
import preparo from '@/assets/produtos/cerrado-preparo.webp';
import antony from '@/assets/equipe/antony.webp';
import gabriel from '@/assets/equipe/gabriel.webp';
import camila from '@/assets/equipe/camila.webp';

export interface Foto { src: ImageMetadata; alt: string }

const reel = (id: string) => `https://www.instagram.com/reel/${id}/`;

export const reels = [
  { cliente: 'Ronã Contadores', tipo: 'Reel institucional', descricao: 'Reel institucional para abrir 2026 e apresentar a proposta de parceria da Ronã com seus clientes.', src: rona, foco: 'rona', href: reel('DTnbWXlEbag') },
  { cliente: 'Clube Benlit', tipo: 'Cobertura de evento', descricao: 'Cobertura audiovisual do lançamento, com registros das conversas e dos participantes do evento.', src: benlit, foco: 'benlit', href: reel('DgI3ufdRl6g') },
  { cliente: 'Vegas Company', tipo: 'Apresentação institucional', descricao: 'Reel de apresentação da Vegas que reúne nossas frentes de trabalho e o posicionamento da marca.', src: vegas, foco: 'vegas', href: reel('DgaQH3IxXnN') },
];

export const reelEvento = { cliente: 'Mix + Baly', tipo: 'Reel de evento', descricao: 'Reel da nossa produção de eventos.', src: mixBaly, foco: 'mix', href: reel('DdZxvCnxVjd') };

export const produtos: { cliente: string; fotos: Foto[] }[] = [
  {
    cliente: 'Áureo Joias e Relógios',
    fotos: [
      { src: brincos, alt: 'Brincos com pedras azul-esverdeadas sobre tecido claro' },
      { src: colarAzul, alt: 'Colar prateado com pingente azul em forma de coração' },
      { src: relogioEstojo, alt: 'Relógio dourado e pulseira em estojo laranja' },
      { src: anelPedras, alt: 'Anel dourado com pedras sobre tecido claro' },
      { src: colarColorido, alt: 'Colar com pingente em forma de coração e pedras coloridas' },
      { src: relogioPulso, alt: 'Relógio dourado e pulseira no pulso' },
      { src: anelVazado, alt: 'Anel dourado vazado em suporte claro' },
      { src: pingente, alt: 'Pingente dourado em forma de coração sobre tecido' },
    ],
  },
  {
    cliente: 'Cerrado Foods',
    fotos: [
      { src: salada, alt: 'Salada com embalagens de queijo mussarela Cerrado Foods' },
      { src: preparo, alt: 'Mãos cortando tomate em uma tábua de madeira' },
    ],
  },
];

export const equipe = [
  { nome: 'Antony', cargo: 'CEO & Founder', arroba: 'antony.vgs', src: antony, alt: 'Antony com microfone na mão, conversando em um evento', foco: 'antony' },
  { nome: 'Gabriel', cargo: 'Sócio e Diretor audiovisual', arroba: 'halliferrec', src: gabriel, alt: 'Gabriel operando uma câmera com estabilizador', foco: 'gabriel' },
  { nome: 'Camila', cargo: 'Sócia e Head de Operações', arroba: 'mila_frazao.vgs', src: camila, alt: 'Camila sorrindo, de óculos', foco: 'camila' },
];

const logos = import.meta.glob<{ default: ImageMetadata }>('@/assets/clientes/*.webp', { eager: true });
const nomesClientes: [string, string][] = [
  ['rona', 'Ronã Contadores'], ['minibox', 'Rede Mini Box 31'], ['remo', 'Remo Materiais de Construção'],
  ['aureo', 'Áureo Joias e Relógios'], ['mais', 'Mais+ Alimentos'], ['cerrado', 'Cerrado Foods'],
  ['sa', 'S&A Máquinas Agrícolas'], ['mix', 'Mix Alimentos'], ['emporium', 'Emporium Piscinas'],
  ['decor-design', 'Decor Design Vidros'], ['pax-palmas', 'Grupo Pax Palmas'], ['compartluz', 'CompartLuz'],
  ['liberty-boss', 'Liberty Boss'],
];
export const clientes: Foto[] = nomesClientes.map(([arquivo, alt]) => {
  const modulo = logos[`/src/assets/clientes/${arquivo}.webp`];
  if (!modulo) throw new Error(`Logo de cliente não encontrado: ${arquivo}`);
  return { src: modulo.default, alt };
});
