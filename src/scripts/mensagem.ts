export interface Respostas { nome: string; empresa: string; objetivo: string; assunto?: string }

/** Monta o texto do WhatsApp. Sem nenhuma resposta, devolve a mensagem padrão. */
export function montarMensagem({ nome, empresa, objetivo, assunto }: Respostas, padrao: string): string {
  const [n, e, o] = [nome, empresa, objetivo].map((t) => t.trim());
  if (!n && !e && !o && !assunto) return padrao;
  const quem = n && e ? `Olá! Sou ${n}, da ${e}.` : n ? `Olá! Sou ${n}.` : e ? `Olá! Falo pela empresa ${e}.` : 'Olá!';
  const partes = [quem, assunto ?? 'Quero conversar com a Vegas sobre meu projeto.'];
  if (o) partes.push(`O que quero alcançar: ${o}`);
  return partes.join(' ');
}
