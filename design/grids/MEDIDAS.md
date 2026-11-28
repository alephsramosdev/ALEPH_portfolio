# Moldes dos mosaicos

Quadro **1440 × 1080 px** (4:3, o mesmo dos cards do site); exporte em **@2x (2880 × 2160)**.
Grade de 8 colunas × 6 linhas: margem 20 px, espaço 16 px, célula 161 × 160 px. Cantos dos blocos: 12 px.

Arquivos por projeto: `capa` (vira o vídeo/pôster do card) e `galeria-N` (seção "Do projeto"). O `.svg` abre no Figma com cada bloco como camada nomeada (A, B, C…).

Ao terminar, exporte cada quadro em JPG @2x com o mesmo nome e coloque em `public/projects/<slug>/` (capa → `poster.jpg`, galeria → `galeria-N.jpg`).

## Layouts

### hexa

| Bloco | Tamanho | @2x | Proporção | Sugestão |
|---|---|---|---|---|
| A | 515 × 336 | 1030 × 672 | ≈ 3:2 | desktop / MacBook |
| B | 515 × 160 | 1030 × 320 | 3.22:1 | faixa / tipografia |
| C | 515 × 512 | 1030 × 1024 | ≈ 1:1 | detalhe / marca |
| D | 338 × 160 | 676 × 320 | 2.11:1 | faixa / tipografia |
| E | 338 × 336 | 676 × 672 | ≈ 1:1 | detalhe / marca |
| F | 515 × 512 | 1030 × 1024 | ≈ 1:1 | detalhe / marca |
| G | 869 × 512 | 1738 × 1024 | 1.70:1 | desktop / MacBook |

### rival

| Bloco | Tamanho | @2x | Proporção | Sugestão |
|---|---|---|---|---|
| A | 338 × 512 | 676 × 1024 | ≈ 2:3 | celular / retrato |
| B | 338 × 336 | 676 × 672 | ≈ 1:1 | detalhe / marca |
| C | 338 × 336 | 676 × 672 | ≈ 1:1 | detalhe / marca |
| D | 338 × 512 | 676 × 1024 | ≈ 2:3 | celular / retrato |
| E | 338 × 336 | 676 × 672 | ≈ 1:1 | detalhe / marca |
| F | 692 × 512 | 1384 × 1024 | ≈ 4:3 | desktop / MacBook |
| G | 338 × 512 | 676 × 1024 | ≈ 2:3 | celular / retrato |
| H | 338 × 160 | 676 × 320 | 2.11:1 | faixa / tipografia |
| I | 338 × 160 | 676 × 320 | 2.11:1 | faixa / tipografia |
| J | 338 × 160 | 676 × 320 | 2.11:1 | faixa / tipografia |

### mosaico

| Bloco | Tamanho | @2x | Proporção | Sugestão |
|---|---|---|---|---|
| A | 515 × 688 | 1030 × 1376 | ≈ 3:4 | celular / retrato |
| B | 869 × 688 | 1738 × 1376 | ≈ 5:4 | desktop / MacBook |
| C | 338 × 336 | 676 × 672 | ≈ 1:1 | detalhe / marca |
| D | 515 × 336 | 1030 × 672 | ≈ 3:2 | desktop / MacBook |
| E | 515 × 336 | 1030 × 672 | ≈ 3:2 | desktop / MacBook |

### divisao

| Bloco | Tamanho | @2x | Proporção | Sugestão |
|---|---|---|---|---|
| A | 869 × 1040 | 1738 × 2080 | ≈ 4:5 | celular / retrato |
| B | 515 × 512 | 1030 × 1024 | ≈ 1:1 | detalhe / marca |
| C | 515 × 512 | 1030 × 1024 | ≈ 1:1 | detalhe / marca |

### quatro

| Bloco | Tamanho | @2x | Proporção | Sugestão |
|---|---|---|---|---|
| A | 692 × 512 | 1384 × 1024 | ≈ 4:3 | desktop / MacBook |
| B | 692 × 512 | 1384 × 1024 | ≈ 4:3 | desktop / MacBook |
| C | 692 × 512 | 1384 × 1024 | ≈ 4:3 | desktop / MacBook |
| D | 692 × 512 | 1384 × 1024 | ≈ 4:3 | desktop / MacBook |

### telas

| Bloco | Tamanho | @2x | Proporção | Sugestão |
|---|---|---|---|---|
| A | 515 × 1040 | 1030 × 2080 | ≈ 1:2 | celular (tela inteira) |
| B | 515 × 1040 | 1030 × 2080 | ≈ 1:2 | celular (tela inteira) |
| C | 338 × 512 | 676 × 1024 | ≈ 2:3 | celular / retrato |
| D | 338 × 512 | 676 × 1024 | ≈ 2:3 | celular / retrato |

### inteiro

| Bloco | Tamanho | @2x | Proporção | Sugestão |
|---|---|---|---|---|
| A | 1400 × 1040 | 2800 × 2080 | ≈ 4:3 | desktop / MacBook |

## Projetos

| Projeto | Capa | Galeria |
|---|---|---|
| erp-fast | hexa | 1: rival · 2: mosaico · 3: telas · 4: divisao · 5: quatro · 6: hexa |
| qg-dnv | hexa | 1: mosaico · 2: rival · 3: telas · 4: divisao · 5: quatro · 6: inteiro |
| app-fast | telas | 1: rival · 2: telas · 3: mosaico |
| loja-fast | hexa | 1: mosaico · 2: rival · 3: divisao · 4: telas |
| erp-le-ange | hexa | 1: rival · 2: mosaico · 3: divisao · 4: telas · 5: quatro |
| atelie-milena-kerbage | hexa | 1: rival · 2: mosaico · 3: telas · 4: divisao · 5: quatro · 6: inteiro |
| site-le-ange | hexa | 1: mosaico · 2: telas · 3: rival · 4: divisao |
| site-fast | hexa | 1: mosaico · 2: telas · 3: rival · 4: divisao |
| kdea | hexa | 1: mosaico · 2: telas · 3: rival |
| sofa-express | hexa | 1: rival · 2: telas · 3: mosaico |
| fast-homes | hexa | 1: mosaico · 2: rival · 3: divisao |
| steel-conecta | hexa | 1: rival · 2: mosaico · 3: telas |
| r-solucoes-transportes | hexa | 1: mosaico · 2: telas · 3: quatro |
| recompre-joias | hexa | 1: rival · 2: telas · 3: mosaico |
| nury-viagens | hexa | 1: mosaico · 2: rival · 3: telas |
| sitio-esperanca | hexa | 1: rival · 2: mosaico · 3: divisao |
| loja-milena-kerbage | hexa | 1: mosaico · 2: telas · 3: rival |

## Capas (seção Projetos)

Três estilos alternados na ordem da lista: hexa, rival, mosaico.

| Projeto | Estilo da capa |
|---|---|
| erp-fast | hexa |
| qg-dnv | rival |
| app-fast | mosaico |
| loja-fast | hexa |
| erp-le-ange | rival |
| atelie-milena-kerbage | mosaico |
| site-le-ange | hexa |
| site-fast | rival |
| kdea | mosaico |
| sofa-express | hexa |
| fast-homes | rival |
| steel-conecta | mosaico |
| r-solucoes-transportes | hexa |
| recompre-joias | rival |
| nury-viagens | mosaico |
| sitio-esperanca | hexa |
| loja-milena-kerbage | rival |

## Galeria do detalhe ("Do projeto")

Grade de 12 colunas no conteúdo de 1280 px, espaço 24. Repete a cada 6 imagens; exporte em @2x.

| Célula | Colunas | Tamanho | @2x | Proporção |
|---|---|---|---|---|
| largo | 12 | 1280 × 720 | 2560 × 1440 | 16:9 |
| retrato | 6 | 628 × 785 | 1256 × 1570 | 4:5 |
| faixa | 12 | 1280 × 640 | 2560 × 1280 | 2:1 |
| dupla-a | 7 | 737 × 553 | 1473 × 1105 | 4:3 |
| dupla-b | 5 | 519 × 553 | 1039 × 1105 | mesma altura da vizinha |

## Cards da roda (hero)

Quadro **840 × 1000 px** (retrato 21:25, o formato do card da roda); exporte em **@2x (1680 × 2000)** como `public/projects/<slug>/molde-roda.png` (ou troque o nome no `hero.tsx`). Margem 16, espaço 12, cantos 10.

### roda · topo

| Bloco | Tamanho | @2x | Proporção |
|---|---|---|---|
| A | 808 × 632 | 1616 × 1264 | ≈ 5:4 |
| B | 398 × 324 | 796 × 648 | ≈ 5:4 |
| C | 398 × 324 | 796 × 648 | ≈ 5:4 |

### roda · lado

| Bloco | Tamanho | @2x | Proporção |
|---|---|---|---|
| A | 520 × 968 | 1040 × 1936 | ≈ 1:2 |
| B | 276 × 478 | 552 × 956 | 0.58:1 |
| C | 276 × 478 | 552 × 956 | 0.58:1 |

### roda · duplo

| Bloco | Tamanho | @2x | Proporção |
|---|---|---|---|
| A | 808 × 640 | 1616 × 1280 | ≈ 5:4 |
| B | 808 × 316 | 1616 × 632 | 2.56:1 |

| Projeto | Layout da roda |
|---|---|
| erp-fast | topo |
| qg-dnv | lado |
| app-fast | duplo |
| loja-fast | topo |
| erp-le-ange | lado |
| atelie-milena-kerbage | duplo |
| site-le-ange | topo |
| site-fast | lado |
| kdea | duplo |
| sofa-express | topo |
| fast-homes | lado |
| steel-conecta | duplo |
| r-solucoes-transportes | topo |
| recompre-joias | lado |
| nury-viagens | duplo |
| sitio-esperanca | topo |
| loja-milena-kerbage | lado |
