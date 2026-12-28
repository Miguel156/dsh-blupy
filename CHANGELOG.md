# Changelog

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
