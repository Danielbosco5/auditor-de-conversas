# Auditor de Conversas

Valide conversas de treinamento e localize mensagens vazias, papéis fora de ordem e exemplos repetidos.

[**Abrir demonstração**](https://danielbosco5.github.io/auditor-de-conversas/) · [Ver dados fictícios](exemplo.json) · [Ver algoritmo](analise.js)

## Experimente

Em conversas, use uma lista de mensagens por exemplo, com role e content. O papel system é opcional no início. Use **Analisar** para recalcular e **Baixar resultado** para salvar o relatório completo em JSON.

### Resultado do exemplo

Indicador | Valor
---|---:
Aprovadas | 2
Revisar | 4
Total | 6

## Como funciona

O auditor usa uma sequência de papéis para diálogos de texto. Ele compara o conteúdo após remover espaços nas pontas e mantém a primeira ocorrência válida. O relatório exportado contém as conversas aprovadas no campo aprovadas. Mensagens multimodais e chamadas de ferramentas ficam fora desse formato.

O formato aceito alterna user e assistant e termina em assistant. A verificação cobre a estrutura das mensagens.

## Executar localmente

Baixe o repositório e abra `index.html` no navegador. A página lê arquivos JSON de até 2 MB e exibe até 150 linhas na tabela. O cálculo roda no seu dispositivo, sem chaves de API ou dependências externas.

Para rodar os testes e reproduzir o exemplo pelo terminal, use Node.js 20 ou superior.

```sh
node --test teste.cjs
node -e "console.table(require('./analise.js')(require('./exemplo.json')).linhas)"
```

[Outros projetos de IA de Daniel Bosco](https://github.com/Danielbosco5#ferramentas-de-ia)
