# Site ARARAT • repaginação aprovada

A página inicial e as páginas internas usam os componentes de `components/ararat/aprovada/`. O conteúdo aprovado da repaginação foi integrado sobre a base `699cd94`.

A animação da home dura 15 segundos. O seletor do Viewer percorre os cortes 03 a 15 de uma série de 19. A pasta `public/ararat/home-aprovada/prostatex/` contém apenas os 13 recortes WebP e os créditos da coleção PROSTATEx. Preserve a atribuição e a licença no site e nos arquivos. A lesão, os contornos e a classificação são ilustrações. Nenhum resultado de inferência é exibido.

## Abrir e testar

No Windows, execute `site/Abrir-ARARAT.cmd` com Node.js 22 ou 24 e npm disponíveis. O script instala as dependências se preciso, gera o build, verifica os links e abre a home em português na primeira porta livre entre 3300 e 3310, somente no computador local. O primeiro uso precisa de internet para instalar os pacotes. Encerre com Ctrl+C.

Em qualquer sistema, a partir de `site/`, execute `npm ci`, `npm run typecheck`, `npm run build`, `node tests/ararat/verifica-repaginacao.mjs` e `node scripts/abrir-local.mjs`. Com o servidor no ar, execute `node tests/ararat/verifica-exposicao.mjs http://127.0.0.1:3300 --publico --dist=.next` ajustando a porta se necessário.

## Manutenção da versão aprovada

O caminho base da tabela é `site/components/ararat/aprovada/`.

| Área | Arquivo |
|---|---|
| Cabeçalho, rodapé, idiomas e navegação | `Site.tsx`, `base.tsx` |
| Home e monitor | `Home.tsx`, `home.css`, `site/public/ararat/home-aprovada/radiologista.webp` |
| Páginas internas | `Solucoes.tsx`, `Plataforma.tsx`, `Evidencias.tsx`, `Empresa.tsx`, `paginas.css` |
| Contato, e-mails, WhatsApp e redes | `Contato.tsx`, `canais.ts`, `relevo.ts`, `contato.css` |
| Animações e interações | `motor.mjs`, `Movimento.tsx`, `ajustes.css` |
| Textos e idiomas | Chamadas a `t(pt, en, es)` nas páginas e registros em `site/lib/ararat/conteudo/` |

O formulário monta a mensagem para o aplicativo de e-mail do visitante. A ação de copiar funciona como alternativa. O visitante confirma o envio no próprio aplicativo. O site não armazena as respostas. A equipe e os contatos podem ser alterados nos arquivos indicados acima.

O vídeo autorizado é servido pela própria Plataforma. Os materiais privados continuam excluídos. A animação do Viewer é posicionada sobre a foto do radiologista por meio de `.monitor` em `home.css`. Se trocar a foto, confira o alinhamento da tela no computador e no celular. Antes de publicar, confirme a liberação editorial dos materiais e os estágios das pesquisas com os responsáveis.

## Referência da integração anterior

As seções a seguir documentam o Atlas e as versões anteriores. Os testes com seletores específicos da antiga interface não são o teste de aceitação da composição atual. As rotas e a política de mídia continuam em `lib/ararat`.

# Guia de edição — site ARARAT integrado (branch `portfolio-site-v1`)

App Next.js em `site/`. A experiência nova ocupa `/` (inglês, principal), `/pt` e `/es`. As versões de comparação continuam em `/previa/…`.

## Onde fica cada coisa

| Quero mudar… | Arquivo |
|---|---|
| Um texto (qualquer página) | `site/lib/ararat/conteudo/en.ts`, `pt.ts`, `es.ts` — mesmas chaves nos três |
| Endereço de uma página | `site/lib/ararat/rotas.ts` (e a pasta da rota em `site/app/(en)`, `site/app/pt`, `site/app/es`) |
| Uma captura (Hub, Viewer, camadas) | `site/lib/ararat/midia.ts` (manifesto: tamanho, tipo, permissão) |
| Foto da equipe | `site/public/ararat/time/` + `FOTOS` em `midia.ts` + `equipe` no conteúdo |
| Estilo comum | `site/styles/ararat/site.css` (base do Atlas) e `integracao.css` (páginas internas) |
| Tipografia | Source Sans 3: títulos Light 300; leitura e controles Regular 400. Arquivos locais e licença em `site/public/ararat/fontes/`; preload/sincronismo em `Cabeca.tsx` |
| Estrutura de uma página | `site/components/ararat/` (`Home`, `Plataforma`, `Solucoes`, `Evidencias`, `Empresa`) |
| Comportamento (montanha, camadas, palco, demonstração, biografia) | `site/lib/ararat/cliente/` |
| Título, descrição e Open Graph | `meta` no conteúdo (todas as páginas, inclusive a Home: `meta.home`); montagem em `site/lib/ararat/metadados.ts` |

## Regras que o próprio build confere

- **Idiomas:** `pt.ts` e `es.ts` têm o tipo do `en.ts`. Faltou uma chave, ou uma lista mudou de tamanho num idioma só? O `npm run build` (typecheck) falha e diz onde.
- **Mídia:** toda captura real está como `permissao: "pendente"` e fica em `public/privado/`, fora do Git. Enquanto houver captura pendente, a variante pública usa uma composição própria para texto (`comCapturas()` em `midia.ts`; textos em `semMidia` nos três idiomas): sem demonstração, sem descrições de tela, sem avisos de régua e sem frases como "mostrado nesta página".
- **Fronteira de publicação:** `lib/ararat/exposicao.json` lista o que a variante pública serve (páginas novas, `/ararat/`, a montanha 1.2.1-03d2 e `/_next/`) e classifica cada pasta de `public/`. O `proxy.ts` responde 404 (`x-ararat-bloqueio: fora-da-publicacao`) a todo o resto: `/privado`, `/previa/*`, `/teste/*`, `/refinada`, `/product`, `/institucional`, `/brand`, `/marca-*`, `/motion`, `/imaging`, também com maiúsculas trocadas, `..` ou via `/_next/image`. Nada foi apagado; na revisão privada tudo responde.
  - Depois do build, `scripts/ararat-verificar-midia.mjs` falha se qualquer saída referenciar `/privado/`, se uma página liberada usar caminho bloqueado ou se surgir pasta nova em `public/` sem classificação.
  - Contra o servidor: `node tests/ararat/verifica-exposicao.mjs http://127.0.0.1:PORTA --publico` pede cada arquivo de `public/` e cada rota do build.
  - Para expor uma versão anterior de propósito: incluir o prefixo em `publico.prefixosArquivos` (ou `paginas`) do `exposicao.json` e mudar a classificação da pasta — decisão do responsável.

## Tarefas comuns

1. **Trocar um texto:** editar a chave nos três arquivos de conteúdo. O espanhol ainda não teve revisão nativa.
2. **Mudar um estágio:**
   - editar o valor em `estagio`, `prostata.componentes[…].estagio` ou nas `fichas`, sempre com a fonte;
   - não promover "desenvolvido" a "validado";
   - a validação externa é dita só no nível da frente de próstata.
3. **Liberar uma captura** depois da permissão por escrito:
   - em `midia.ts`, mudar `permissao` para `"publica"`;
   - mover o arquivo para `site/public/ararat/capturas/` e versionar.
4. **Ver localmente:** `docs/review/atlas-integracao-2026-10-14/abrir-revisao.cmd` serve as duas variantes em 127.0.0.1 (revisão privada e variante pública) e confere a fronteira.
5. **Preview na Vercel:**
   - Root Directory `site`, install `npm ci`, build `npm run build`;
   - nunca definir `ARARAT_REVISAO_PRIVADA` num ambiente aberto;
   - promover para produção só por pedido explícito.
6. **Domínio definitivo** — `ORIGEM_OFICIAL` em `lib/ararat/ambiente.ts` define a origem de canonical, `og:url`, hreflang e sitemap na produção da Vercel. `ARARAT_SITE_URL` permite testar URLs absolutas em prévias sem liberar indexação.

## Tipografia (22/10/2026)

- Source Sans 3 substitui Lora/Inter no site novo: Light 300 nos títulos editoriais e Regular 400 em leitura e controles. Ênfases e rótulos pequenos mantêm pesos reais de 500 a 700.
- WOFF2 variável latino (28.872 bytes) e latino estendido (60.088 bytes), hospedados no próprio site, licença SIL OFL. Origem e referências em `public/ararat/fontes/README-SourceSans3.md`. Sem Adobe Fonts ou CDN em execução.
- O `<head>` espera a família/pesos novos antes das medidas da abertura e do SplitText. O ritmo das animações, os pacotes e a marca SVG não mudam.
- O token histórico `--serif` continua como alias dos títulos, agora apontando para a família sans-serif escolhida. Lora e Inter permanecem em disco para preservar as versões anteriores; não são preloaded no site novo.
- Na abertura, os limites de largura do título e da descrição usam `10em` e `28em`, equivalentes às larguras anteriores. Não voltar aos `16ch`/`44ch` da fonte antiga: o glifo zero é mais estreito nesta família e mudava a composição da montanha. O teste de movimento público confere a mesma composição da produção em 7 janelas, nos três idiomas.
- Ao trocar fontes, conferir quebras, máscaras, acentos, idiomas, zoom e restauração no navegador. Não copiar quebras de linha da fonte anterior nem compensar a rolagem por script.

## Textos e SEO (21/10/2026)

- Cada página tem uma intenção própria em `meta` (título e descrição): Home = empresa e foco; Soluções = frentes
  clínicas; Próstata = segmentação prostática, lesões suspeitas e PI-RADS; Plataforma = preparação do caso e revisão
  pelo radiologista; Evidências = o que cada estudo avaliou. Não repetir o mesmo texto entre páginas.
- `extra.tituloHome` saiu: a Home usa `meta.home`, como as demais (antes o título vinha de `extra.tituloHome` e a
  descrição de `abertura.sub`).
- Próstata: `prostata.pesquisa` é uma linha de pesquisa (imagem + dados clínicos), separada dos quatro componentes e da
  categoria PI-RADS; estágio `investigacao`, sem números. Em Evidências, a ficha `risco` e o campo "Aplica-se a" de
  cada estudo.
- Estágio `novo` = "Em aprimoramento" (classificador PI-RADS: primeira versão treinada, sendo refeita).
- Não publicar números de desempenho, nem como disponíveis: PI-RADS funcional, justificativa por componente, risco
  calibrado, recomendação de biópsia, laudo pronto para assinatura ou tempo de processamento.
- Somente páginas públicas da produção no domínio oficial podem ser indexadas. As prévias continuam com `noindex`.

## Movimento: transição entre páginas e montanha (revisão privada, 14/10/2026)

- **Transição entre páginas (candidata):** `components/ararat/EntradaPagina.tsx` + `styles/ararat/transicoes.css`.
  - Na navegação no app, o conteúdo de cada seção entra em 180 ms (opacidade e 6 px); o fundo das seções aparece inteiro.
  - Voltar/avançar: só opacidade. Carga direta, idioma, âncora na mesma página, reduzido e pausa: sem entrada.
  - Aprovada e ativada também na variante pública; `?transicao=atual|candidata` compara apenas na revisão privada.
- **Montanha:** pública usa `MONTANHA_APROVADA` (1.3.1, repouso de 5 s); a revisão mantém a 1.2.1 como base de comparação.
  - A candidata do Motion `1.3.1-03d2-candidato` (20/10: repouso de 5 s entre passagens de luz, contado do fim
    completo da passagem; o resto igual à 1.3.0) fica em `lib/ararat/montanha-candidata.ts`, que só o servidor importa
    e que vale só na revisão privada. A anterior `1.3.0-03d2-candidato` fica no mesmo arquivo só para comparação.
  - Escolha com `?montanha=estavel|candidata|anterior`, guardada na aba.
  - Pacotes em `public/previa/home-montanha-1.3.1-03d2-candidato/` (módulo `014e0257…`, manifest `798b37d0…`) e
    `public/previa/home-montanha-1.3.0-03d2-candidato/` (`1ef10fb2…`): sem alteração; os posters vêm da estável.
  - A 1.3.1 está liberada na pública, com os bytes originais intactos. A 1.3.0 permanece bloqueada; capturas e rotas anteriores também.
  - Comparação do repouso: `tests/ararat/verifica-montanha-repouso.mjs`.
- Nova versão do Motion: novo acordo em `docs/coordination`, cópia do commit dele, conferência do sha256 do módulo e do manifesto, e atualização de `montanha-candidata.ts`.

## Cabeçalho, foco e bloco de saídas (15/10/2026)

- **Cabeçalho:** `.cab` é `position: fixed` sobre `.cab-lugar`, que reserva a altura `--head`.
  - Não volte a `sticky`: com `scroll-padding-top` no `html`, o foco num controle do cabeçalho sticky faz o Chromium
    rolar a página ~460 px.
  - Conferido por `tests/ararat/verifica-foco-saidas.mjs`.
- **Bloco de saídas (Model):** com JS e o módulo ainda pendente, mostra a 1ª camada no tamanho do módulo, com as abas
  reservadas, o aviso e a legenda.
  - Sem JS, com falha ou passados 4 s (`camadas.ts`): as duas figuras em sequência.
  - Se mudar o módulo ou o tamanho lógico (374×380), mude também as regras "pendente" em `site.css`.
- **Palco do caso:**
  - restauração pelo histórico sem troca cruzada e sem a transição do indicador;
  - `#cap-*` na carga é respeitado;
  - a âncora sai do endereço quando o visitante rola para outro capítulo.
- **Âncora de leitura (todas as páginas, `montarAncoraDeLeitura` em `comum.ts`):** depois que o próprio visitante rola
  mais de 48 px (roda, toque, teclas), a `#âncora` sai da entrada atual do histórico (replaceState; path, query e
  history.state ficam). Assim, voltar/avançar devolve a posição de leitura, e não a âncora. Carga direta, links para
  seções, idioma sem leitura e hash sem alvo não mudam. Conferido por `tests/ararat/verifica-ancora-historico.mjs`.
  - Também conta como leitura apertar o botão na barra de rolagem da página (Chromium/Edge: `pointerdown` no `<html>`
    fora da área do documento) e o botão do meio. Barras sobrepostas (macOS, celular) só por roda, toque e teclado.
- **Abertura (Home) na volta pelo histórico:** `abertura.ts` guarda o decisor de composição (puro, por URL do módulo
  de composição) e o aplica NA MONTAGEM quando já existe; a medida é sempre nova (janela, cabeçalho, texto do idioma).
  Assim a abertura nasce na altura final antes de o navegador devolver a rolagem. Conferido por
  `tests/ararat/verifica-home-restauracao.mjs` (inclui o rodapé de cada variante).
- **Documento novo (recarga, volta vinda de outro site sem bfcache):** não há decisor em memória, e o navegador
  devolve a rolagem antes de o JS montar. Por isso a geometria INICIAL já é a final, sem guardar nada:
  - abertura (desktop ≥ 900): antes da composição, `site.css` limita a altura à faixa e o poster ocupa o espaço que
    sobra ao texto (`.hero:not([data-composta])`; `aplicar()` marca `data-composta`). Nada é recortado;
  - Viewer: com JS, só a 1ª vista aparece até as abas montarem (`.vistas:not([data-abas])`);
  - marcas dos capítulos com `width`/`height` (a largura da marca SVG mudava o cabeçalho de 1 para 2 linhas);
  - palco (≥ 1024×820): `data-palco="pendente"` no servidor quando há o bloco de saídas; os capítulos já ficam na
    geometria do palco e cada mídia fica visível ao lado do seu capítulo até ir para o palco. `caso.ts` troca por
    `ativo` ou retira (tela menor, bloqueio, falha).
  - Se mudar a altura da abertura, as abas do Viewer, as marcas ou a grade do palco, mude também essas regras.
  - Conferido por `tests/ararat/verifica-home-documento-novo.mjs`, contra uma cópia estática do DOM final: o desvio
    que sobra é o da própria restauração do Chromium (registrado à parte, aparece também sem nenhum script).
- **Entradas editoriais (candidato; `lib/ararat/cliente/entradas.ts`):** só na revisão privada, com
  `?editorial=candidato` (guardado na aba; `?editorial=atual` volta ao padrão). Dois momentos da Home: fio cobre e
  título do caso (sobe 8 px, 4 no celular); fio e título da evidência (só aparece). CSS puro (`@keyframes` em
  `site.css`, bloco "Entradas editoriais"); o módulo só marca `data-entrada` (espera/entra) num grupo ainda abaixo da
  janela. Sem biblioteca. O esquema tem animação própria (abaixo). Nada escondido por padrão; nunca na restauração,
  com âncora, pausa ou movimento reduzido; uma vez por aba; prazo de 1,5 s se o IntersectionObserver não responder.
  Conferido por `tests/ararat/verifica-entradas-editoriais.mjs`.
- **Esquema "onde roda" (E14; `lib/ararat/cliente/esquema.ts`, `styles/ararat/esquema.css`):** na Home e na Plataforma, um
  caso percorre origem → pasta → Hub → nuvem → Viewer → relatório, uma vez por aba e página, em 4,9 s. O CSS já traz o
  esquema completo; o módulo só prepara a espera. Tempos em `JANELAS` e `ACENDE`; rótulo da volta em
  `evidHome.saidas_rot`. Se um texto do esquema mudar de número de linhas, atualize as alturas do teste
  `tests/ararat/verifica-esquema.mjs`.
- **Montanha: poster OU canvas (19/10/2026):** `site.css` esconde o `picture` do poster com `data-montanha=canvas` e o
  `.hero-host` com `data-montanha=poster` (`visibility`, nunca `display:none`: a composição mede `.hero-arte`). O
  servidor entrega `poster`; `abertura.ts` marca `canvas` dois quadros depois de criar o módulo (o canvas já tem o
  quadro completo) e volta a `poster` na falha e no `destroy`. Sem JS ou em falha, só o poster. Pacotes intactos.
  - 20/10: o módulo monta com `intro: false` (o poster completo já está pintado; com ele oculto, a abertura fazia a
    montanha completa sumir e recomeçar). Abertura visível = decisão do proprietário/Motion.
  - A troca de arquivo do poster para a composição decidida só acontece depois de o novo arquivo estar decodificado
    (antes, alguns quadros ficavam sem arte). Conferido por `tests/ararat/verifica-montanha-sequencia.mjs`.
- **Títulos por linhas (`lib/ararat/cliente/textos.ts`, GSAP 3.15.0 core + SplitText):** padrão na variante pública.
  Na revisão privada, `?texto=gsap` compara com `?texto=atual` (guardado na aba; padrão privado preservado). Substitui
  as entradas editoriais e a E2 nesses títulos.
  - Alvos marcados com `data-texto`: `h1` (Home, Plataforma, Soluções, Próstata, Tireoide, Evidências, Empresa) e
    `titulo` (Home: caso e evidência). Nada mais se move. Novo alvo = acrescentar o atributo (e rever o teste).
  - Valores em `PARAMETROS` (textos.ts): h1 780 ms/linha, 105 ms entre linhas; títulos 680/85; celular (< 900 px)
    700/90 e 620/75; yPercent 108 → 0 mais uma folga de .3em (nada aparece pela margem da máscara antes da subida), opacidade .15 → 1, `power3.out`.
  - O `<head>` (`Cabeca.tsx`) segura o h1 numa carga elegível; prazo só de CSS de 2,5 s (`site.css`, bloco "Títulos por
    linhas"). Divide depois das fontes, da composição e, na Home, da montanha; resize, fonte tardia, recomposição,
    pausa, reduzido, âncora e saída terminam completos e desfazem a divisão.
  - Revisão: caixa fixa "Rever entrada" / "Ver atual". Teste: `tests/ararat/verifica-textos-linhas.mjs`.
  - Ativação pública preparada em 21/10 após aprovação do ritmo. Sem promoção de mídia, sem retirar noindex e sem autorização de deploy implícita.
- **Rodapé:** o crédito "Imagens: coleção PROSTATEx…" só aparece se alguma captura pode ser exibida na variante
  (`rodape.aviso`); sem capturas, `rodape.avisoSemImagens` (só a frase da revisão pelo radiologista).

## Player da Plataforma V4.4 (25/12/2026)

A seção `#video` usa a demonstração ilustrativa horizontal de 32 s em português. O botão da Home e a página Plataforma compartilham `VIDEO_PLATAFORMA` em `lib/ararat/midia.ts`. A pasta `public/ararat/video/v44` contém apenas o MP4 web (SHA-256 `f7a66c3ec92722c938ea0dcd1cfb2f979d5a2d2ac195c63949e80806583ab61a`), a capa e as miniaturas dos cinco capítulos.

Em `components/ararat/aprovada`, edite capítulos e resumo em `Plataforma.tsx`, controles em `player.mjs` e layout em `player.css`. O player inicia sem som quando 45% do vídeo fica visível, respeita movimento reduzido e pausa manual. Sem JavaScript, o vídeo usa os controles nativos. Com o servidor iniciado, execute `node tests/ararat/verifica-player-v44.mjs http://127.0.0.1:3302` ajustando a porta se necessário.

## Vídeo anterior "Hub e Viewer em ação" (22/10/2026)

- Seção `#video` da Plataforma (logo depois da apresentação), chamada discreta na Home (apresentação dos produtos) e
  atalho no submenu da Plataforma. Textos em `plataforma.video` nos três idiomas (o texto dentro do vídeo é em português).
- Um vídeo em dois enquadramentos (`VIDEO_DEMO` em `lib/ararat/midia.ts`): horizontal; vertical até 699 px. O formato é
  escolhido no clique; antes disso só a capa do formato da tela é pedida. Sem autoplay e sem loop; pausa global para o
  vídeo, retomar não reproduz; sair da página para e interrompe a transferência (`lib/ararat/cliente/video.ts`).
- **Publicação aprovada pelo proprietário em 22/10/2026**, após validação com a equipe. Os dois derivados otimizados
  (16,3 MB horizontal / 14,2 MB vertical) e capas ficam em `public/ararat/video/03d2-v2/`, servidos no mesmo domínio.
  Só os dois MP4 têm exceção exata no `.gitignore`; ambos são binários no Git. Originais e demais capturas continuam
  fora desta autorização. Substituições futuras devem usar outra versão de pasta e passar por nova conferência.
- Teste: `node tests/ararat/verifica-video.mjs URL --publico --canal=msedge` usa os MP4 reais no Edge instalado e
  confere leitura parcial (Range), ambos os formatos e bloqueios privados. `--canal=chrome` também é suportado;
  `--webm` mantém o modo histórico de teste de cópias, sem servir de prova de reprodução MP4.

## Variáveis de ambiente

| Variável | Efeito |
|---|---|
| `ARARAT_REVISAO_PRIVADA=1` | Revisão local: capturas reais, demonstração e parâmetros de teste (`?ritmo=atual`, `?saidas=falha`, `?io=0`, `?demo=falha`, `?montanha=falha\|estavel\|candidata\|anterior`, `?camadas=fade/duplo`, `?e2=1`, `?editorial=`, `?texto=atual\|gsap`). **Nunca em Preview aberto.** |
| `ARARAT_SITE_URL` | Domínio confirmado (ainda não existe) |
| `ARARAT_BUILD_DIR` | Pasta do build (o abridor usa `.next-revisao` e `.next-publico`) |
| `ARARAT_RAIZ_DEPENDENCIAS` | Raiz do Turbopack quando `node_modules` é junção/link para outro checkout (o abridor define, ex.: `C:\mvp_ararat_site`). Sem a variável, nada muda |


## Fundo decorativo aprovado (23/10/2026)

Soluções, Plataforma e Empresa compartilham `FundoVideo`, nos três idiomas, sem parâmetro de revisão. A mídia versionada fica em `/ararat/fundos/mineral-v1/`: desktop 803.561 bytes, celular 198.651 bytes e poster 44.446 bytes. Os dois derivados não têm faixa de áudio. A opacidade aprovada é 0,26 no desktop e 0,18 no celular, sem alterar altura ou texto. A pausa global, movimento reduzido, economia de dados, aba oculta e saída da área visível interrompem a reprodução; sem JavaScript ou em falha permanece o poster. Os originais e os estudos mineral/estratos continuam privados. A fonte, a Home, o vídeo demonstrativo e os pacotes do Motion não foram alterados.


## Identidade ARARAT v2.0 (26/10/2026)

A marca do site passa a usar os assets versionados em `/ararat/marca-v2/`, selecionados do `ARARAT_Brand_System_v2.0.zip` fornecido pelo proprietário. A origem, o SHA-256 do ZIP e os hashes dos arquivos estão em `integracao.json`. A assinatura compacta mantém a moldura e segue a aplicação do kit: 40 px no cabeçalho desktop, 32 px no celular e no rodapé, sem alterar os 64/56 px do cabeçalho. Hub e Viewer usam as assinaturas compactas de 32 px. A assinatura Model, que já existia no site mas não veio no kit, foi composta com o mesmo símbolo, ARARAT em curvas e a receita de produto do kit: Source Sans 3 Light 300, cap 34/100, tracking 0,12 em e intervalo 0,62 cap. Os SVG fornecidos não foram redesenhados. A linha de terreno substitui o divisor antigo mantendo sua área.

Source Sans 3 e suas licenças já eram idênticas ao pacote e foram preservadas. O contexto mineral/clínico com cobre permanece conforme as aplicações e os tokens de contexto do próprio kit. Não foram importados os novos vídeos de revelação nem a proposta futura para a Home: montanha, GSAP e fundo em vídeo aprovados continuam preservados. Os assets antigos permanecem disponíveis para comparações históricas. Nenhum original, PDF, gravação, captura de revisão ou gerador privado foi incluído.
