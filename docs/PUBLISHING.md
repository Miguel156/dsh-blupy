# Publicação — GitHub e Plugin Market

Este repositório é publicado como `Miguel156/dsh-blupy`. O pacote npm, quando publicado, usa o nome `dsh-blupy`.

## 1. GitHub

O código já está pronto para o repositório público:

```sh
git push -u origin main
gh repo edit Miguel156/dsh-blupy \
  --description "Blupy — a little blue whale buddy for DeepSeek Harness" \
  --add-topic dsh-plugin,deepseek-harness,dsh,mascot,pixel-art
```

O tópico `dsh-plugin` é exigido pelo catálogo do Plugin Market. O pacote já traz `repository`, `homepage`, `bugs`, `engines.dsh` e o manifesto `dsh.bundle`.

## 2. Release com o tarball

O artefato de instalação é gerado com `npm pack` e anexado à release:

```sh
npm pack
sha256sum dsh-blupy-1.5.1.tgz > dsh-blupy-1.5.1.tgz.sha256
gh release create v1.5.1 \
  dsh-blupy-1.5.1.tgz dsh-blupy-1.5.1.tgz.sha256 \
  --repo Miguel156/dsh-blupy \
  --title "Blupy 1.5.1" \
  --notes-file CHANGELOG.md
```

O endereço abaixo é fixado na tag (não usa `latest`), então continua válido depois de novas versões:

```text
https://github.com/Miguel156/dsh-blupy/releases/download/v1.5.1/dsh-blupy-1.5.1.tgz
```

Instalação para usuários:

```sh
dsh plugin add github:Miguel156/dsh-blupy
# ou, usando o tarball da release:
dsh plugin add https://github.com/Miguel156/dsh-blupy/releases/download/v1.5.1/dsh-blupy-1.5.1.tgz
```

O guia do mercado observa que, com npm, versões recém-publicadas podem levar até 24 h para aparecer sem fixar a versão. Esta release não depende de npm.

## 3. Catálogo do Plugin Market (dsh-market e DSH Discover)

O app do mercado (`dshmarket`) **não recebe entradas diretamente**. O catálogo fica em [`awesome-dsh-plugin/awesome-dsh-plugin`](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin), em um arquivo YAML por plugin. O app e o Discover leem o mesmo índice.

### Arquivo de entrada pronto

O arquivo deve se chamar `data/plugins/Miguel156__dsh-blupy.yml` e conter exatamente:

```yaml
url: https://github.com/Miguel156/dsh-blupy
name: Miguel156/dsh-blupy
category: fun
description:
  en: A little pixel-art whale under the DSH composer that acts out the agent's work, follows subagents as mini helpers, and keeps 23 outfits, 30 accessories and 29 idle tricks.
icon: https://raw.githubusercontent.com/Miguel156/dsh-blupy/main/assets/icon-180.png
tarball: https://github.com/Miguel156/dsh-blupy/releases/download/v1.5.1/dsh-blupy-1.5.1.tgz
```

Notas do guia de contribuição:

- o nome do arquivo segue `owner__repo.yml`;
- `description.en` é uma linha só, termina com ponto e descreve o que o código faz (números batem: 23 figurinos, 30 acessórios, 29 brincadeiras);
- não há comentários no YAML;
- `icon` é um PNG raster quadrado hospedado no GitHub; `tarball` é um `.tgz` do GitHub Releases;
- o repositório precisa ter o tópico `dsh-plugin` e pelo menos **1 dia de vida** na checagem automática. Uma PR aberta antes disso tem o gate reexecutado automaticamente depois, segundo o próprio guia;
- envie uma PR com **um único arquivo**, sem editar os READMEs gerados.

### Abrindo a PR

```sh
gh repo fork awesome-dsh-plugin/awesome-dsh-plugin --clone --remote
cd awesome-dsh-plugin
git checkout -b add-blupy
# crie data/plugins/Miguel156__dsh-blupy.yml com o YAML acima
git add data/plugins/Miguel156__dsh-blupy.yml
git commit -m "Add Miguel156/dsh-blupy"
git push -u origin add-blupy
gh pr create --repo awesome-dsh-plugin/awesome-dsh-plugin \
  --head Miguel156:add-blupy \
  --title "Add Miguel156/dsh-blupy" \
  --body "Adds Blupy, an original pixel-art whale mascot for DSH. Host + Client bundle, MIT, no runtime dependencies or network calls; 23 outfits, 30 accessories, 29 idle tricks. The repository and release tarball are public."
```

O catálogo também pode ser testado localmente com `npm ci && node scripts/generate-readme.mjs` dentro do fork. A PR fica sujeita a revisão humana; a idade mínima do repositório é uma barreira de entrada, não uma avaliação de qualidade.

## 4. npm (opcional)

O guia recomenda publicar no npm para melhor experiência de instalação e contagem de downloads, mas a listagem **não depende disso**. O nome `dsh-blupy` estava livre no registro em 2026-12-28; a sessão de publicação não tinha autenticação npm configurada.

Para publicar depois:

```sh
npm login
npm publish --access public
# confira que dist-tags.latest é 1.5.1 e que o tarball resolve antes de divulgar
npm view dsh-blupy version dist.tarball
```

O campo `repository` já aponta para este repositório, o que permite ao catálogo vincular o pacote npm automaticamente. Não adicione um campo `npm:` ao YAML.

## 5. Checklist antes de divulgar

- [ ] `Miguel156/dsh-blupy` público, branch `main` enviada e tópico `dsh-plugin` aplicado.
- [ ] Release `v1.5.1` publicada com `dsh-blupy-1.5.1.tgz` e `.sha256` (e as anteriores mantidas como histórico).
- [ ] Entrada `data/plugins/Miguel156__dsh-blupy.yml` da PR do catálogo atualizada para o tarball `v1.5.1`.
- [ ] `assets/icon-180.png` e `docs/art/*.png` acessíveis na branch `main`.
- [ ] CI do repositório verde (`node scripts/build-client.mjs` não deixa diff em `client.js`).
- [ ] Teste de instalação por `github:Miguel156/dsh-blupy` em um perfil DSH 0.4.0-rc.1 (validado no CLI empacotado com perfil temporário e também pelo carregamento do link local).
- [ ] PR do catálogo aberta com um único YAML; acompanhar o gate e a revisão.
