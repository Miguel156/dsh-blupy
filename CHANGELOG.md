# Changelog

## 1.2.2 — 2026-12-28

- **Barra inferior alinhada ao cartão do compositor:** o dock do Blupy deixou de ocupar a largura total da coluna e passou a usar exatamente a mesma largura máxima e o mesmo centro do cartão do chat (`--dsh-composer-card-max-width`). Os indicadores nativos (turnos/etapas, velocidade, tokens, acertos no cache e contexto) agora começam na borda esquerda do cartão, e o Blupy fica junto à borda direita desse mesmo cartão, sem sair dos limites da caixa do chat. O estado minimizado (“Mostrar Blupy”) acompanha o alinhamento.

## 1.2.1 — 2026-12-28

- **Barra inferior reorganizada:** no modo padrão (abaixo do compositor), o espaço do dock agora usa toda a largura da coluna do chat. Os indicadores nativos do DSH — turnos/etapas e desempenho, tokens e acertos no cache — e a porcentagem de contexto ficam todos agrupados à esquerda, com largura natural e sem reticências. O Blupy fica à direita, com o palco redimensionado para caber todas as animações dentro dos limites da coluna do chat, e os botões de engrenagem/minimizar acompanham o mascote. A pílula “Mostrar Blupy” também fica no canto direito quando minimizado.
- **Mini-ajudantes corrigidos:** a camada de desenho dos minis chamava `drawMini` sem passar o pintor, causando exceção de quadro quando havia mini-ajudantes ativos. A chamada foi corrigida e coberta por teste de renderização.
- **Testes:** 30 testes, incluindo o layout do dock (leituras com largura natural à esquerda, palco à direita e pílula minimizada) e o desenho de mini-ajudantes.

## 1.2.0 — 2026-12-28

- **Experimentar sem estorvo:** na aba Animações, clicar em **Experimentar** agora fecha o guarda-roupa para a animação rodar no palco real, em tela cheia. Quando ela termina, o painel reabre sozinho exatamente onde estava: mesma aba, mesma rolagem e foco no botão clicado. Se você reabrir o guarda-roupa manualmente no meio da prévia, ela é interrompida e a posição também é preservada.
- **GIF animado no topo do GitHub:** o README em português e inglês agora abre com um GIF 896×120 gerado pelo próprio motor do Blupy, mostrando as animações reais de pensando, raciocinando, usando o computador, comemorando e dançando (loop de ~15 s, paleta compartilhada e visual pixel-perfect). Os scripts `scripts/render-demo-frames.mjs` e `scripts/make_demo_gif.py` permitem regerar o GIF. A captura fixa anterior continua disponível em `docs/art/blupy-em-acao.png` para o catálogo.
- **Testes:** 28 testes, incluindo o controlador de prévia (duração, reabertura, interrupção, cancelamento e restauração de rolagem/foco).

## 1.1.1 — 2026-12-28

- **Cena de computador mais junto e mais clara:** o mascote agora fica ao lado do monitor (antes havia um vão largo entre os dois). Durante o uso do computador, a bolha de pensamento aparece à esquerda do Blupy, sem encostar no monitor, no mouse ou nas luzes da tela.
- **Bolha de raciocínio à esquerda:** na cena de raciocínio, a bolha também foi para o lado esquerdo para não sobrepor a página de código/laptop à direita.
- **Alinhamento direito da sobreposição corrigido:** em “Sobre a conversa” com alinhamento à direita, o mascote agora fica no canto direito acima do compositor, na área calma marcada na print, em vez de centralizado na faixa larga. O alinhamento esquerda/centro continua igual, e a pílula “Mostrar Blupy” acompanha a nova posição.
- **Testes:** 23 testes, incluindo a geometria do alinhamento direito, a posição da cena de computador e a reflexão da bolha para a esquerda.

## 1.1.0 — 2026-12-28

- **Posição sobre a conversa:** novo ajuste opcional “Sobre a conversa” mantém o padrão abaixo do compositor, mas permite flutuar o Blupy acima da caixa de mensagem, em cima do texto, sem reservar espaço no layout. Inclui alinhamento esquerda/centro/direita e acompanha redimensionamentos da janela.
- **Minimizar e restaurar:** botão “–” ao lado da engrenagem minimiza o mascote para uma pílula compacta “Mostrar Blupy”, nas duas posições. O estado é salvo e o botão de restaurar tem rótulo acessível.
- **Pensando e raciocinando mais vivos:** cenas reforçadas com balanço, nadadeira tamborilando, bolha pulsante, faíscas e engrenagem girando. No Host, eventos escopados (`agent/assistant-stream`, `subagent/*`, `agent/error`) agora são assinados com `{ global: true }` e `agent/status` running serve de fallback, para o Blupy reagir de verdade durante raciocínio, resposta e ferramentas.
- **Idioma explícito:** Ajustes → Idioma do Blupy com Automático (idioma do DSH), Português (Brasil) e English. O dicionário inglês foi completado (nomes de figurinos, paletas, chapéus, rostos e animações), e a troca atualiza o guarda-roupa, botões, rótulos e legenda ao vivo na hora.
- **Documentação para contribuir:** `CONTRIBUTING.md` reescrito com o passo a passo de fork, branch, desenvolvimento, testes, commit e abertura de PR para novas funcionalidades; novo `docs/TRANSLATIONS.md` ensina a adicionar um idioma; novo modelo de PR em `.github/PULL_REQUEST_TEMPLATE.md`.
- **Testes:** 20 testes cobrindo o listener global e fallback de status no Host, validação dos novos ajustes, cobertura de todos os dicionários e os textos em inglês.

## 1.0.0 — 2026-12-28

- Primeira release pública do **Blupy**, o bonequinho baleinha azul para o DeepSeek Harness.
- Host com projeção de atividade por sessão, classificação de ferramentas e falhas em categorias seguras, suporte a subagentes/minis e rota autenticada de long-poll via `ctx.connection.fetch`.
- Client em pixel art procedural: 14 cenas de trabalho, comemoração, erro por classe, pausa, soneca, 4 chegadas, 27 brincadeiras ociosas e saudação por clique.
- Guarda-roupa com 23 figurinos, 8 paletas, 30 acessórios, animações ligáveis/desligáveis com prévia, ajustes de tamanho/minis/frequência/soneca/movimento/figurino por horário.
- Persistência local das preferências; textos pt-BR e inglês; rótulos acessíveis e suporte a movimento reduzido.
- Repositório preparado para publicação: licença MIT, testes unitários, CI, screenshots da interface real, tarball de release e documentação de privacidade/artigo para o catálogo do Plugin Market.
