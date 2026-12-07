export function gerarResposta(texto: string): string {
  const mensagem = texto.toLowerCase().trim();

  if (mensagem.includes('tudo bem')) {
    return 'Tudo bem por aqui! E com você?';
  }

  if (/\b(oi|olá|ola|opa)\b/.test(mensagem)) {
    return 'Olá! Que bom falar com você!';
  }

  if (mensagem.includes('projeto')) {
    return 'Que legal! Como está o desenvolvimento?';
  }

  if (mensagem.includes('obrigado')) {
    return 'Por nada! Conte comigo.';
  }

  if (mensagem.includes('tchau')) {
    return 'Até mais! Tenha um ótimo dia.';
  }

  if (mensagem.includes('?')) {
    return 'Boa pergunta! Podemos conversar sobre isso.';
  }

  return 'Entendi! Me conte um pouco mais.';
}