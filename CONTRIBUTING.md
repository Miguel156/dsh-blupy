# Contribuindo com o Blupy

Obrigado pelo interesse! Issues e pull requests são bem-vindos, em português ou inglês.

## Antes de abrir um PR

1. Descreva o comportamento observado e o esperado (versão do DSH, tema, tamanho da janela e passos para reproduzir).
2. Para mudanças de código, edite os arquivos em `src/client/` e rode `node scripts/build-client.mjs`; **não** edite `client.js` à mão.
3. Rode `node --test tests/*.test.mjs` e `node --check index.js`.
4. Se adicionar uma animação, acessório, figurino ou paleta, inclua:
   - a entrada nos dados (`src/client/data.js`);
   - o desenho em `art.js` ou `scenes-*.js`/`gags.js`;
   - os textos em `pt` e `en` (`src/client/i18n.js`);
   - a cobertura em `tests/render.test.mjs`.
5. Mantenha o princípio de privacidade: nada de prompts, respostas, argumentos ou resultados de ferramentas saindo do Host.

## Escopo

- Bugs de renderização, acessibilidade, novos acessórios e melhoria das cenas são muito bem-vindos.
- Não envie código, imagens ou personagens do busy-clawd, do Claude ou de terceiros sem licença compatível.
- Mudanças que alterem o formato do protocolo Host↔Client devem incrementar `PROTOCOL` e manter um período de compatibilidade.

## Licença

Ao contribuir, você concorda em licenciar sua contribuição sob a licença MIT deste repositório.
