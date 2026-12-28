# Contribuindo com o Blupy

Obrigado pelo interesse! Issues e pull requests são bem-vindos, em português ou inglês. Este guia mostra o caminho completo para **adicionar uma funcionalidade** ou **uma tradução** e abrir a PR no repositório [Miguel156/dsh-blupy](https://github.com/Miguel156/dsh-blupy).

> Em resumo: faça um fork → crie uma branch a partir da `main` → mexa em `src/client/` (nunca em `client.js`) → rode `node scripts/build-client.mjs` e os testes → faça commit e abra a PR contra `main`. Para traduções, siga também [docs/TRANSLATIONS.md](docs/TRANSLATIONS.md).

## 1. Antes de começar

- **Abra uma issue primeiro** para ideias grandes ou mudanças de comportamento (ex.: nova posição do mascote, novo evento do Host, reformulação visual), para combinarmos o escopo antes de você investir tempo. Correções pequenas e traduções podem ir direto para a PR.
- Você precisa de **Git** e **Node.js 20 ou mais recente** (o CI usa Node 24). O plugin não tem dependências de runtime: não é necessário `npm install`.
- Leia o [código de conduta implícito](#licenca-e-convivencia): seja gentil, descreva o problema com clareza e não envie conteúdo de terceiros sem licença.

## 2. Fork, clone e branch

Você pode usar o GitHub CLI (`gh`) ou a interface web do GitHub.

### Com GitHub CLI

```sh
gh repo fork Miguel156/dsh-blupy --clone --remote
cd dsh-blupy
git switch main
git pull upstream main
git switch -c feat/minha-ideia
```

Se o clone já existir:

```sh
git remote -v                      # confira se origin é o seu fork e upstream é o Miguel156/dsh-blupy
git switch main
git pull upstream main
git switch -c feat/minha-ideia
```

### Pela interface web

1. Clique em **Fork** em https://github.com/Miguel156/dsh-blupy e crie o fork na sua conta.
2. Clone o seu fork: `git clone https://github.com/SEU-USUARIO/dsh-blupy.git` e entre na pasta.
3. Adicione o repositório original como `upstream`:

   ```sh
   git remote add upstream https://github.com/Miguel156/dsh-blupy.git
   git fetch upstream
   git switch -c feat/minha-ideia upstream/main
   ```

Use uma branch descritiva, por exemplo:

| Tipo de contribuição | Exemplos de branch |
| --- | --- |
| Funcionalidade nova | `feat/posicao-sobreposicao`, `feat/minimizar` |
| Correção | `fix/animacao-pensando`, `fix/idioma-ingles` |
| Documentação | `docs/guia-pr` |
| Tradução | `i18n/es`, `i18n/fr` |

## 3. Como o código está organizado

| Arquivo | Para que serve |
| --- | --- |
| `index.js` | **Host** (Node): ouve eventos do DSH, categoriza ferramentas sem ler o conteúdo e expõe as rotas `/api/dsh-blupy/pet` e `/health`. Não fala com a internet. |
| `src/client/data.js` | Listas de paletas, chapéus, rostos, corpos, figurinos, animações e ajustes padrão. |
| `src/client/art.js` | Primitivas de desenho pixel-art, mascote, acessórios e objetos de cena. |
| `src/client/engine.js` | Máquina de estados do mascote, filtro de privacidade, humor, sono, ritmo das brincadeiras e persistência. |
| `src/client/scenes-a.js` / `scenes-b.js` / `gags.js` | Cenas de trabalho, descanso, eventos únicos e brincadeiras ociosas. |
| `src/client/i18n.js` | Dicionários de textos visíveis. Novos idiomas entram aqui. |
| `src/client/styles.js` | CSS do palco, botões, modal e sobreposição. Use os tokens `--dsw-alias-*` para acompanhar o tema. |
| `src/client/ui.js` | Componentes React, seletor de idioma, posição (abaixo/sobre a conversa), minimizar, loja e cliente de long-poll. |
| `src/client/main.js` | Registra o idioma e os slots do DSH (`conversation.composer.dock`, `conversation.input.dock`, `shell.overlay`). |
| `client.js` | **Gerado** por `scripts/build-client.mjs`. Não edite à mão; o CI verifica se está sincronizado. |
| `tests/` | Testes do Host e do motor/renderização em Node, sem dependências externas. |
| `locale/*.json` | Título e descrição vistos no gerenciador de plugins do DSH. |
| `docs/` | Guias de publicação, arte e tradução. |

### O caminho de um evento

`DSH → index.js (BlupyHub) → long-poll /api/dsh-blupy/pet → ui.js (BlupyStage) → engine.js → canvas`

O mascote só reage a **nomes de ferramentas, tipos de evento e categorias de erro**. Nunca envie para o Client (nem para fora) prompts, respostas, argumentos, saídas de ferramentas ou caminhos de arquivo. Se sua funcionalidade precisar de um dado novo, ele deve ser um rótulo seguro, como os já existentes (`reasoning`, `reply`, `command`, `edit`…). Mudou o formato do protocolo? Incremente `PROTOCOL` em `index.js` e mantenha compatibilidade com versões antigas.

## 4. Receita: adicionar uma funcionalidade

1. **Descreva o resultado** na issue/PR: o que o usuário vê, quando, e como testar.
2. **Crie a branch** (seção 2).
3. **Escolha onde mexer** com a tabela acima. Para uma nova cena/brinquedo/acessório, o checklist prático é:
   - [ ] dados e validação em `src/client/data.js` (e `normalizeSettings` em `engine.js`, se for um ajuste novo);
   - [ ] desenho em `art.js`, `scenes-*.js` ou `gags.js` — use `now` para animar de forma determinística, sem `setTimeout`/`requestAnimationFrame` próprios, e respeite `motion: 'reduced'`;
   - [ ] textos em **todos** os dicionários de `src/client/i18n.js` (`pt` e `en`, além de qualquer outro já existente);
   - [ ] testes em `tests/render.test.mjs` (renderize de verdade e verifique ids/contagens) ou `tests/host.test.mjs` (eventos, rotas, classificação);
   - [ ] UI (se houver): componente em `ui.js`; estilo em `styles.js`; se precisar de slot do DSH, registre em `main.js`;
   - [ ] documentação: README/README.en e `CHANGELOG.md` (seção “Não lançado”).
4. **Opcional para UI:** ícone/botão novo deve ter nome acessível (`aria-label`), foco visível e funcionar por teclado. Para sobreposições flutuantes, use o slot `shell.overlay` e não sequestre cliques fora do mascote.
5. **Rode o build e os testes** (seção 6).
6. **Atualize o bundle gerado** (`client.js`) com o build e inclua-o no mesmo commit/PR da mudança em `src/client/`.
7. **Faça commits pequenos e claros**, por exemplo:

   ```sh
   git add src/client client.js tests CHANGELOG.md
   git commit -m "feat: adiciona posição sobre a conversa"
   ```

8. **Envie para o seu fork e abra a PR** (seção 7).

### Caso especial: novo idioma ou correção de tradução

Siga o guia completo em [docs/TRANSLATIONS.md](docs/TRANSLATIONS.md). Em resumo, para um idioma novo: dicionário completo em `src/client/i18n.js`, inclusão em `MESSAGES` e em `SELECTABLE_LANGUAGES` (`src/client/data.js`), textos `language.<código>` em todos os dicionários, `locale/<código>.json` com título/descrição, testes e, se possível, captura de tela. O teste automático percorre todos os dicionários registrados e acusa qualquer chave faltando.

### Se mexer no Host (`index.js`)

- Eventos de agente e subagente são **escopados**: registre `ctx.on(nome, fn, { global: true })` para recebê-los na raiz do perfil.
- Não bloqueie o event loop nem faça I/O de rede.
- Rotas ficam sob `/api/dsh-blupy` e devem continuar respondendo mesmo quando não há sessão ativa.
- Adicione um teste em `tests/host.test.mjs` que aplique o plugin a um contexto falso e verifique opções/rotas.

## 5. Capturas de tela e arte

- Capturas para README devem ser do DSH real, sem tokens, e-mails, prompts privados ou dados pessoais. Recorte para destacar o mascote e feche abas sensíveis.
- O CI não gera capturas; se a sua mudança altera a aparência de forma relevante, anexe uma imagem na PR (antes/depois ajuda muito).
- O GIF do topo do README é gerado do motor real; se a sua mudança alterar as animações de demonstração (pensando, raciocinando, computador, comemoração ou dancinha), regenere-o com `node scripts/render-demo-frames.mjs release/demo-frames` e `python scripts/make_demo_gif.py release/demo-frames docs/art/blupy-animacoes.gif` (Pillow + numpy) e inclua o GIF atualizado na PR.
- Não use arte, sprites ou personagens de terceiros sem licença compatível com MIT. O Blupy é inspirado no conceito de bichinho de estimação do busy-clawd, mas todo o desenho e código são originais.

## 6. Build e testes (obrigatório antes de enviar)

Na raiz do repositório:

```sh
node scripts/build-client.mjs      # gera client.js a partir de src/client/*.js
node --check index.js
node --check client.js
node --test tests/*.test.mjs
```

O CI (`.github/workflows/ci.yml`) roda isso em Node 24 e falha se `client.js` estiver diferente do gerado, se houver erro de sintaxe ou se algum teste falhar. Prefira rodar localmente antes de abrir a PR.

## 7. Commit, push e pull request

```sh
git status                         # confira que client.js gerado e docs/tests estão incluídos
git add -A
git commit -m "feat: descreve a mudança em uma linha"
git push -u origin feat/minha-ideia
```

### Abrindo a PR pelo GitHub CLI

```sh
gh pr create \
  --repo Miguel156/dsh-blupy \
  --base main \
  --head SEU-USUARIO:feat/minha-ideia \
  --title "feat: posição sobre a conversa" \
  --body-file .github/PULL_REQUEST_TEMPLATE.md
```

> Dica: em vez de `--body-file`, escreva um corpo claro seguindo a seção “O que a PR deve conter” abaixo. O modelo não é obrigatório, mas ajuda.

### Abrindo pela interface web

Depois do `push`, o GitHub mostra um botão **Compare & pull request** no seu fork. Confira se a base é `Miguel156/dsh-blupy: main` e o compare é `SEU-USUARIO:feat/minha-ideia`. Preencha título e descrição e clique em **Create pull request**.

### O que a PR deve conter

- **Título** no estilo `feat: …`, `fix: …`, `docs: …` ou `i18n: …`.
- **Problema:** o que incomoda hoje ou a ideia que falta; linked issue se houver (`Closes #123`).
- **Solução:** o que mudou e por quê; decisões de UX (ex.: “o padrão continua abaixo do compositor; a sobreposição é opcional”).
- **Como testar:** passos objetivos no DSH (ex.: abrir Ajustes → Posição → Sobre a conversa).
- **Evidências:** screenshots/GIF curto quando a aparência muda; saída dos testes (`28 passing` ou mais).
- **Checklist:**
  - [ ] alterei `src/client/` e regenerbei `client.js` com o build;
  - [ ] todos os testes passam;
  - [ ] textos novos estão em `pt` e `en` (e nos demais idiomas existentes);
  - [ ] nenhum dado privado de sessão é coletado/enviado;
  - [ ] documentação/CHANGELOG atualizados quando aplicável.

### Depois de abrir

- O CI roda automaticamente. Se falhar, clique em **Details** para ver o log e envie o ajuste na mesma branch (`git push`) — a PR atualiza sozinha.
- Responda aos comentários da revisão de forma objetiva. Se discordar, explique o raciocínio; chegamos a um consenso antes do merge.
- Não feche e recrie a PR para “limpar” commits; prefira `git commit --amend` ou `git rebase -i` apenas se a branch for sua e ninguém estiver revisando o código antigo.
- O merge é feito por quem mantém o repositório. Releases e publicação no Plugin Market seguem [docs/PUBLISHING.md](docs/PUBLISHING.md).

## 8. Licença e convivência

Ao contribuir, você concorda em licenciar sua contribuição sob a licença [MIT](LICENSE) deste repositório. Você confirma que o código e as imagens enviados são de sua autoria ou têm licença compatível.

Sem assédio, discriminação, pressão ou exposição de informações privadas de outras pessoas. Seja gentil nas revisões: todos estamos aqui para deixar o Blupy mais gostoso de usar.

Obrigado por contribuir! 💙
