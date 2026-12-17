'use strict';

function exigir(condicao, mensagem) {
  if (!condicao) throw Error(mensagem);
}

function lista(valor, nome, limite = 1000) {
  exigir(Array.isArray(valor) && valor.length > 0 && valor.length <= limite,
    nome + ' deve ter de 1 a ' + limite + ' itens.');
  return valor;
}

function texto(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function analisar({conversas}) {
  const vistas = new Map();
  const contagem = new Map();
  const aprovadas = [];
  const linhas = lista(conversas,'Conversas',10000).map((mensagens,i) => {
    const erros = new Set();
    if (!Array.isArray(mensagens) || mensagens.length === 0) {
      erros.add('Sem mensagens');
    } else {
      const inicio = mensagens[0]?.role === 'system' ? 1 : 0;
      mensagens.forEach((msg,j) => {
        if (!texto(msg?.content)) erros.add('Texto ausente');
        if (j < inicio) return;
        const esperado = (j - inicio) % 2 === 0 ? 'user' : 'assistant';
        if (msg?.role !== esperado) erros.add('Ordem incorreta');
      });
      if (mensagens.at(-1)?.role !== 'assistant') erros.add('Sem resposta final');
    }
    let repetida = '';
    if (!erros.size) {
      const limpa = mensagens.map(m => ({role:m.role,content:m.content.trim()}));
      const chave = JSON.stringify(limpa);
      if (vistas.has(chave)) {
        erros.add('Duplicada');
        repetida = ' (#' + vistas.get(chave) + ')';
      } else {
        vistas.set(chave,i + 1);
        aprovadas.push(limpa);
      }
    }
    for (const erro of erros) contagem.set(erro,(contagem.get(erro) || 0) + 1);
    return [i + 1,Array.isArray(mensagens) ? mensagens.length : 0,erros.size ? [...erros].join(', ') + repetida : 'Aprovada'];
  });
  return {
    indicadores:[['Aprovadas',aprovadas.length],['Revisar',linhas.length - aprovadas.length],['Total',linhas.length]],
    barras:[...contagem],colunas:['Conversa','Mensagens','Resultado'],linhas,aprovadas
  };
}

if (typeof module !== 'undefined') module.exports = analisar;
