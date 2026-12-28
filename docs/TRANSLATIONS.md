# Traduções do Blupy

Obrigado por ajudar o Blupy a falar mais línguas! Este guia explica onde ficam os textos, como adicionar um idioma novo e como abrir a PR.

## Idiomas atuais

| Código | Idioma | Dicionário do Client | Metadados do plugin | Selecionável em Ajustes |
| --- | --- | --- | --- | --- |
| `pt` | Português (Brasil) | completo em `src/client/i18n.js` | `locale/pt.json` | sim |
| `en` | English | completo em `src/client/i18n.js` | `locale/en.json` | sim |
| `zh` | 中文 | ainda não traduzido; usa inglês como fallback de compatibilidade com o DSH | ainda não | não |
| automático | segue o idioma do DSH | — | — | padrão |

Os testes automáticos percorrem **todos** os dicionários de `MESSAGES` e falham se faltar qualquer chave visível. Uma tradução nova deve chegar completa.

## Onde cada texto aparece

1. **Textos do Client** (abertura do guarda-roupa, abas, ajustes, nomes de figurinos, paletas, chapéus, acessórios, animações, brincadeiras e legenda de acessibilidade): `src/client/i18n.js`.
2. **Título e descrição no gerenciador de plugins do DSH**: `locale/en.json` e `locale/pt.json` (`meta.title` e `meta.description`).
3. **Textos de documentação** (README, este guia etc.): não precisam entrar na PR de um idioma novo, mas são bem-vindos.

O Blupy não usa arquivos `.po` nem serviços externos de tradução: os dicionários são objetos JavaScript com a mesma chave em todos os idiomas.

## Passo a passo para adicionar um idioma novo (exemplo: espanhol `es`)

1. **Crie uma issue ou comente** que você vai traduzir para `es`, para evitar trabalho duplicado.
2. **Crie a branch** a partir da `main` atualizada:

   ```sh
   git checkout main
   git pull upstream main
   git checkout -b i18n/es
   ```

3. **Copie o dicionário completo** de `PT` em `src/client/i18n.js` (ou de `EN_OVERRIDE`) e traduza todos os valores para o novo idioma. Não deixe chaves faltando nem mude os nomes das chaves.

   No fim de `src/client/i18n.js`, registre o dicionário em `makeMessages()`:

   ```js
   const ES_OVERRIDE = {
     title: 'El guardarropa de Blupy',
     // … todas as chaves visíveis …
   }

   function makeMessages() {
     const pt = { ...PT }
     const en = { ...PT, ...EN_OVERRIDE }
     const es = { ...en, ...ES_OVERRIDE }
     return { pt, en, es }
   }
   ```

   **Dica:** copie `{ ...en }` como base e sobrescreva com o texto traduzido; assim é mais difícil esquecer uma chave. Valores idênticos em outros idiomas (nomes próprios, “Aurora”, “Coral”, “Solar”) podem ser mantidos.

4. **Adicione o idioma à lista de seleção** em `src/client/data.js`:

   ```js
   const SELECTABLE_LANGUAGES = ['pt', 'en', 'es']
   ```

   Em Ajustes, os botões são gerados a partir dessa lista. O código de idioma precisa ter uma chave `language.<código>` em todos os dicionários (por exemplo, `language.es: 'Español'` em `pt`, `en` e `es`). O valor exibido para cada idioma é o nome nativo dele (Português, English, Español…).

5. **Crie os metadados do gerenciador de plugins** em `locale/es.json`, com a mesma estrutura dos arquivos existentes:

   ```json
   {
     "meta": {
       "title": "Blupy — tu compañero azul para DSH",
       "description": "Una pequeña ballena en pixel art para DeepSeek Harness. (…)"
     }
   }
   ```

   Use o código do idioma no nome do arquivo. O DSH escolhe o recurso pelo idioma ativo do gerenciador de plugins.

6. **Verifique se nenhuma chave ficou faltando.** O teste já faz isso para todo dicionário registrado em `MESSAGES`:

   ```sh
   node scripts/build-client.mjs
   node --test tests/*.test.mjs
   ```

   Se o teste apontar `es missing keys`, complete as chaves listadas. Se você adicionar textos novos (por exemplo, um idioma com gênero gramatical ou marcas de pontuação diferentes), mantenha os placeholders `{…}` intactos quando existirem.

7. **Atualize esta tabela** em `docs/TRANSLATIONS.md` (adicione a linha `es`) e, se quiser, registre a novidade em `CHANGELOG.md` na seção “Não lançado”.

8. **Confira visualmente no DSH**, se possível: abra o guarda-roupa, vá em **Ajustes → Idioma do Blupy**, escolha o novo idioma e percorra as abas Figurinos, Acessórios, Animações e Ajustes. Confira também o tooltip/label do mascote e a legenda ao vivo com leitor de tela.

9. **Envie a PR** seguindo [CONTRIBUTING.md](../CONTRIBUTING.md). Inclua na descrição:
   - o código do idioma e o nome nativo;
   - se a tradução foi revisada por uma pessoa falante nativa (ajuda muito, mas não é obrigatório para abrir a PR);
   - uma captura de tela da aba Ajustes no idioma novo, se possível.

## Regras de ouro

- **Não altere chaves existentes** nem o significado de uma chave; outras pessoas e testes dependem delas.
- **Não traduza nomes de código:** `dsh-blupy`, `blupy`, `conversation.composer.dock`, `dsh.bundle`, `localStorage` e atributos ARIA permanecem iguais.
- **Use linguagem acolhedora e curta.** Os botões e chips têm pouco espaço; evite frases longas em rótulos.
- **Nomes dos próprios idiomas** em `language.<id>` ficam no idioma nativo (English, Português, Español, Français…).
- **Não faça chamadas de rede** para buscar traduções; tudo é embutido no bundle.
- **Nada de credenciais** em exemplos ou capturas de tela.

## Revisão de uma tradução existente

Correções de português ou inglês também são muito bem-vindas! Abra uma issue ou PR com a chave, o texto atual, o texto sugerido e o motivo. Se a mudança afetar só um idioma, rode os testes e anexe uma captura antes/depois quando o layout mudar.

Obrigado por fazer o Blupy falar com mais gente! 💙
