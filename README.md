# Blupy

**Português** | [English](README.en.md)

<img src="docs/art/blupy-animacoes.gif" alt="GIF animado do Blupy, a baleinha azul em pixel art: pensando, raciocinando, usando o computador, comemorando e dançando" width="896">

**Blupy é um bonequinho baleinha azul em pixel art para o DeepSeek Harness (DSH).** Ele mora na faixa abaixo do compositor e encena o que o agente está fazendo — pensa, roda comandos, edita código, lê, navega, escreve respostas, comemora, dorme, brinca enquanto espera e acompanha os subagentes como mini-ajudantes. Inspirado nas ideias do [busy-clawd](https://github.com/samyin999/busy-clawd), é um projeto independente e **não uma cópia**: código e arte são originais, e o personagem não é o Clawd nem usa a marca da Anthropic.

[![DSH](https://img.shields.io/badge/DSH-%5E0.4.0--rc.1-4d6bfe)](package.json) [![Testes](https://img.shields.io/badge/testes-35%20passando-2bbb8a)](tests) [![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-88a8ff)](LICENSE) [![Rede](https://img.shields.io/badge/rede-nenhuma%20requisi%C3%A7%C3%A3o%20externa-7a869d)](#privacidade-e-permiss%C3%B5es)

> Projeto de fã, não afiliado nem endossado pela DeepSeek ou pela Anthropic. DeepSeek e DeepSeek Harness são marcas de seus donos. O Blupy é um personagem original; o busy-clawd foi inspiração conceitual.

## O que ele faz

| O DSH está… | O que o Blupy encena |
| --- | --- |
| pensando na sua mensagem | balança o corpo, tamborila a nadadeira e faz a bolha de pensamento pulsar com ideias e engrenagem girando |
| raciocinando | digita no laptop com a bolha de pensamento à esquerda, balança a cabeça e acompanha o código rolando com destaque e faíscas orbitando |
| escrevendo a resposta | digita no laptop enquanto uma página vai sendo preenchida |
| rodando comando (`pwsh`, terminal etc.) | opera um teclado na frente de um terminal |
| editando arquivos | digita no laptop ao lado de uma página de código; linhas vermelhas e verdes trocam com um lápis |
| lendo ou pesquisando | usa uma lupa sobre uma página com a linha destacada descendo |
| navegando na web | aponta para uma página que carrega e rola |
| usando o computador (`cua_run_code`) | fica junto do monitor segurando o mouse e clicando nos botões, com a bolha de pensamento à esquerda |
| mandando recado (`send_message`, `im_send`…) | lança um aviãozinho de papel |
| criando ou consultando lembrete (`schedule_*`) | examina uma nota amarela e um relógio |
| planejando (metas, timeline, tarefas) | aponta para uma planta azul e tem uma ideia |
| esperando você | olha uma ampulheta e bate os dedinhos |
| orientando subagentes | confere um checklist enquanto cada mini trabalha no seu laptop |
| terminando | solta fogos, confete e dá dois pulinhos |
| falhando | muda a cena conforme o tipo: sem conexão, tempo esgotado, servidor, autorização, limite ou erro genérico |
| parado há uns minutos | tira uma soneca com Zzz; clique nele para acordar |

O mapeamento é feito **pelo nome da ferramenta e pelo tipo do evento**, nunca pelo conteúdo. Qualquer ferramenta desconhecida (MCP, plugin) vira uma animação genérica de engrenagem.

### Mais coisas para ver e fazer

- **29 brincadeiras ociosas** — bolhas subindo, espirro, bocejo comprido, alongamento, dancinha e cantarola com notas e claves musicais, peixinho visitante, água-viva, arco-íris no jato, estrela cadente, esconde-esconde contando, bolha gigante que estoura, coceira, pulinhos, pirueta com salto e flip de acrobata, soluço, hipnose com relógio de bolso, cochicho com onomatopeias, soneca rápida, montinho de bolhas, carinho, aceno, escovando os dentes, a encenação “Do a barrel roll” com o coelho piloto assustando o Blupy e mais. Dá para desligar cada uma e **experimentar qualquer uma na hora** pela aba Animações.
- **Prévia sem estorvo** — cada brincadeira tem um botão **Experimentar**. Ao clicar, o guarda-roupa fecha para você ver a animação rodando no palco de verdade; quando ela termina, o painel volta sozinho exatamente onde você parou (mesma aba, rolagem e botão em foco).
- **Mini-ajudantes** — cada subagente vira um mini Blupy trabalhando no laptop, até o limite escolhido (padrão 5, de 0 a 5). Sempre que há subagentes em cena, os mini Blupys ficam alinhados à esquerda e o Blupy principal se posiciona à direita. Quando um mini conclui com sucesso, ele fica ao lado do laptop com o visto verde, dá um joinha, uma puladinha orgulhosa, e só então flutua para fora; se falhar, aparece um X vermelho e ele sai triste, sem joinha. Se chegarem mais do que o limite, até cinco miniaturas aparecem e um contador com bolinhas orbitando fica acima do grupo à esquerda.
- **Barra inferior organizada** — no modo padrão, os indicadores do DSH (turnos/etapas, tokens, acertos no cache e contexto) ficam juntos à esquerda, alinhados à borda do cartão do compositor e sem texto cortado; o Blupy fica à direita, dentro dos limites desse cartão. Os botões de configurações e minimizar ficam escondidos por padrão e aparecem suavemente ao passar o mouse sobre o Blupy (ou ao chegar neles pelo teclado); em telas de toque, ficam sempre visíveis. Ao minimizar, a pílula “Mostrar Blupy” acompanha o canto direito.
- **Guarda-roupa** — abra com o **botão de engrenagem** ou com o **botão direito** no Blupy. São **23 figurinos prontos**, **8 paletas** (Cobalto, Meia-noite, Aurora, Violeta, Coral, Esmeralda, Solar e Gelo) e **30 acessórios** para misturar: 15 chapéus, 6 itens de rosto e 9 itens de corpo. Escolher um acessório transforma o visual em “Personalizado”.
- **Idioma do Blupy** — escolha explícita entre **Automático (idioma do DSH)**, **Português** e **English** em Ajustes. A troca vale na hora para o guarda-roupa, botões, rótulos e legenda ao vivo, sem depender do idioma da interface do DSH.
- **Posição e minimização** — o padrão continua embaixo do compositor. Em Ajustes → Posição, escolha **Sobre a conversa** para o Blupy flutuar **acima da caixa de mensagem, em cima do texto**, sem reservar espaço no layout; dá para alinhar à esquerda, centro ou direita. À direita, ele fica no canto direito acima do compositor, na área livre ao lado da conversa. O botão **“–”** ao lado da engrenagem minimiza o mascote para uma pílula discreta **“Mostrar Blupy”**, que o traz de volta com um clique.
- **Ajustes** — tamanho (Pequeno/Médio/Grande), quantidade de minis, frequência das brincadeiras, tempo para dormir, movimento (Automático/Sempre/Reduzido) e figurino automático pelo relógio (Cobalto de dia, Noturna das 18h às 6h).
- **Chegadas com estilo** — quatro maneiras de surgir ao abrir a conversa.
- **Só para você** — ele muda a carinha, pisca, respira, solta bolhas e responde a cliques com um aceno e corações sempre que a aba está aberta.
- **Acessível** — canvas com botão nativo, foco visível, rótulo e legenda ao vivo (`aria-live`) no idioma escolhido (português ou inglês), e respeito à preferência “reduzir movimento” do sistema.

Tudo é desenhado em um canvas de 448 × 60 pixels lógicos com filtro nearest-neighbour: zero imagens externas em tempo de execução, zero dependências de runtime.

## Como usar

1. **Clique no Blupy** para receber um “oi” (aceno, corações e piscadinha).
2. **Clique com o botão direito** nele — ou passe o mouse sobre o Blupy para revelar os botões e clique na **engrenagem** (no modo sobreposição, logo acima dele) — para abrir o **Guarda-roupa do Blupy**. O botão **“–”** ao lado minimiza o mascote; para trazê-lo de volta, clique na pílula **“Mostrar Blupy”**.
3. Navegue pelas abas **Figurinos**, **Acessórios**, **Animações** e **Ajustes**. Tudo é salvo na hora no armazenamento local do navegador deste computador e sobrevive a recarregamentos e novas sessões.
4. Para fechar, use o **X**, `Esc` ou clique fora do painel.

<img src="docs/art/guarda-roupa.png" alt="Guarda-roupa do Blupy aberto no DSH, com a aba Figurinos e 23 opções" width="720">

## Instalação

### Do GitHub (jeito mais simples)

No DSH, abra **Plugins → Adicionar plugin** e informe:

```text
github:Miguel156/dsh-blupy
```

Ou, pelo terminal:

```sh
dsh plugin add github:Miguel156/dsh-blupy
```

O DSH pede reinício ou recarrega sozinho conforme a versão. Se o Blupy não aparecer na hora, recarregue a janela; se o DSH indicar reinício, reinicie uma vez.

### Do pacote de release

Baixe [dsh-blupy-1.5.1.tgz](https://github.com/Miguel156/dsh-blupy/releases/download/v1.5.1/dsh-blupy-1.5.1.tgz) e instale-o pelo gerenciador de plugins do DSH (ou `dsh plugin add <arquivo-ou-url>`). A release traz também o SHA-256.

### De um clone local

```sh
git clone https://github.com/Miguel156/dsh-blupy.git
cd dsh-blupy
node scripts/build-client.mjs     # opcional: o client.js já vem pronto
```

Depois, em **Plugins → Adicionar plugin**, escolha a pasta local. O pacote não tem dependências nem scripts de instalação.

### Requisitos

- **DeepSeek Harness `^0.4.0-rc.1`** no perfil Web/Desktop. A linha v1.5 foi verificada no DSH `0.4.0-rc.1` com o CLI empacotado no Windows 11: composição do bundle, inicialização do servidor Web, rota de saúde e long-poll do mascote, além do artefato do Cliente no grafo de boot. A rota usa `ctx.connection.fetch`, compatível com navegador e Electron. Para DSH 0.3, use a v1.4.1.
- Nenhum Node/pnpm em tempo de execução é necessário para usar o plugin.

## Privacidade e permissões

- **O que o Host observa:** apenas tipos e envelopes de eventos da sessão — início/fim de turno, tipo do trecho em streaming (raciocínio/texto, sem o texto), nome e categoria de ferramentas, se uma ferramenta terminou com erro, e ciclo de vida de subagentes (ids e status). Erros viram apenas uma classe segura (`network`, `timeout`, `auth`, `limit`, `server`, `other`).
- **O que nunca sai do Host:** prompts, respostas, raciocínio, argumentos, resultados, caminhos de arquivo, mensagens de erro e ids de sessão de outras abas.
- **Rede:** nenhuma requisição externa. O Client só faz `fetch` autenticado de mesma origem para a rota `/api/dsh-blupy/pet` do próprio DSH, que é um long-poll com timeout de 12 s. Não há analytics, telemetria nem fontes remotas.
- **Armazenamento:** as preferências do guarda-roupa ficam no `localStorage` do seu DSH, neste computador (chave `dsh-blupy.wardrobe.v1`). O Host mantém somente um resumo em memória; nada é gravado em arquivo ou no log da sessão.
- **O que você pode desligar:** remova o bundle em **Plugins**; o Host e o Client somem e o DSH volta ao normal. Pode desligar animações individualmente nas Abas Animações/Ajustes. O plugin não registra ferramentas, prompts, comandos nem altera o agente.

## Semelhanças e diferenças em relação ao busy-clawd

O Blupy existe porque gostamos da ideia do [busy-clawd](https://github.com/samyin999/busy-clawd): um bichinho que atua o trabalho do agente em vez de só mostrar um spinner. O Blupy é uma **recriação independente para o DSH**, com personagem, código e arte próprios. Não há código, imagens ou personagens do busy-clawd neste repositório.

| Funcionalidade do busy-clawd | No Blupy |
| --- | --- |
| pensa, lê, roda comandos, edita, navega, escreve, comemora | sim, cada uma com sua cena |
| mini para cada subagente, até 5 | sim, sempre à esquerda e até 5 visíveis; o principal vai para a direita quando há minis |
| enxame com mais de 5 subagentes | sim, contador e pequenos satélites; não há o mesmo “swarm” visual detalhado do original |
| fala oi ao ser clicado | sim, no Blupy e nos minis |
| 29 coisas para fazer enquanto espera | sim, 29 brincadeiras desenhadas em código |
| dorme depois de alguns minutos parado | sim, tempo configurável (2, 5 ou 10 min, ou nunca) |
| guarda-roupa com 23 times e cerca de 150 itens | 23 figurinos, 30 acessórios e 8 paletas; tudo editável ao vivo |
| anúncios/chegadas e figurinos diferentes por sessão | 4 chegadas e figurino por horário (dia/noite); não usa pasta/repositório para escolher roupa |
| pede ao agente para criar cosméticos/animações em arquivo | ainda não: a personalização é feita pelas abas do guarda-roupa |
| lembrete/loop, avião para outro agente, mouse e teclado, sem conexão, sem cota | lembretes e aviões para ferramentas equivalentes; mouse/teclado e falhas de conexão/limite/cota quando o DSH emite o erro correspondente |
| monitores e comandos em segundo plano | só enquanto a ferramenta está ativa; trabalhos destacados que continuam após a resposta não são acompanhados |
| versão para terminal (TUI) | **não** — o Blupy vive apenas na interface Web/Desktop do DSH |
| cosméticos e animações personalizados por Claude | não é possível criar arquivos de animação pelo agente |

Também não há encenação específica para compactação de conversa, porque o DSH `0.4.0-rc.1` não expõe um evento público de início/fim de compactação ao plugin; e “sem cota” só aparece quando o DSH relata um erro dessa classe. Veja o código do Host para confirmar exatamente o que é observado.

## Desenvolvimento

Sem dependências externas. Precisa apenas de Node 24+ para compilar/testar.

```sh
node scripts/build-client.mjs     # gera client.js a partir de src/client/*.js
node --test tests/*.test.mjs      # 35 testes: Host, privacidade, long-poll, desenho, estado, prévia e layout
```

O `client.js` é um único artefato no formato do `window.__ModuleLoader__` do DSH, gerado por concatenação dos fontes em `src/client/`. Edite os fontes e rode o build; não edite `client.js` à mão.

O GIF do topo é renderizado pelo próprio motor do Blupy: `node scripts/render-demo-frames.mjs release/demo-frames` gera os quadros e `python scripts/make_demo_gif.py release/demo-frames docs/art/blupy-animacoes.gif` monta o GIF (opcional; precisa de Pillow e numpy, como o gerador de ícone).

| Arquivo | Papel |
| --- | --- |
| `index.js` | Host: projeção de atividade por sessão, classificação de ferramentas/erros, long-poll autenticado em `/api/dsh-blupy/pet` e `/health` |
| `src/client/art.js` | primitivas de pixel art, baleinha, 30 acessórios, props e telas |
| `src/client/engine.js` | estado (ociosidade, sono, minis, transições, clique, preferências) |
| `src/client/scenes-a.js`, `scenes-b.js`, `gags.js` | direção das cenas de trabalho, one-shots, chegadas e 29 brincadeiras |
| `src/client/ui.js` | ponte de telemetria, store do guarda-roupa e componentes React das duas slots |
| `src/client/data.js`, `i18n.js`, `styles.js` | catálogo, textos pt/en e estilos com tokens do DSH |
| `tests/` | testes com `node:test`; o renderizador usa um canvas falso para exercitar todas as cenas |
| `locale/*.json` | título/descrição exibidos pelo gerenciador de plugins |

A arquitetura é em duas metades: o **Host** transforma eventos públicos do DSH em acontecimentos sem conteúdo; o **Client** registra o canvas em `conversation.composer.dock` e o guarda-roupa em `shell.overlay`, consome o long-poll e desenha tudo. A telemetria não toca no log da sessão. 

## Publicação e contribuição

O repositório está organizado para o GitHub e para o catálogo do Plugin Market (dsh-market / DSH Discover). O passo a passo, incluindo o arquivo de entrada em `awesome-dsh-plugin` e a release com tarball, está em [docs/PUBLISHING.md](docs/PUBLISHING.md). Ideias e correções são bem-vindas em issues/PRs; veja [CONTRIBUTING.md](CONTRIBUTING.md) para o passo a passo de como abrir uma PR de **nova funcionalidade** e [docs/TRANSLATIONS.md](docs/TRANSLATIONS.md) para adicionar ou corrigir um **idioma**.

## Licença e créditos

Código sob [MIT](LICENSE) © 2026 Miguel. O personagem Blupy, o ícone e as ilustrações foram criados para este projeto (arte procedural em canvas e SVG próprio); as capturas em `docs/art/` são da interface real do DSH. O busy-clawd, de samyin999, foi inspiração conceitual; Clawd pertence à Anthropic e não é usado aqui. Consulte também [docs/ARTWORK.md](docs/ARTWORK.md).
