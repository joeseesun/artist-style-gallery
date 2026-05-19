# Artist Image Generation Notes

Updated: 2026-05-19 Asia/Shanghai

## Summary

- Original selected artists: 500
- Artists retained on the website: 383
- Artists omitted because no WebP image was generated: 117
- Orphan WebP files not present in source data: 0
- Final website data intentionally includes only artists with local generated WebP images.
- Unified prompt source: `data/site-config.ts`
- Current unified prompt: `远处是山，近处是深林和小溪，{画家名字}风格的一幅画`
- Final generation provider used for the last pass: HiAPI chat completions, `gpt-image-2`, `1:1`, `1K`.

## Retained Artists With Images

| # | Artist | 中文名 | 风格分类 | Image |
|---:|---|---|---|---|
| 1 | Alphonse Mucha | 阿尔丰斯·穆夏 | 装饰艺术与黄金插画时代 | `/generated/alphonse-mucha.webp` |
| 2 | Claude Monet | 克劳德·莫奈 | 印象派与后印象派 | `/generated/claude-monet.webp` |
| 3 | Vincent van Gogh | 梵高 | 其他风格/混合跨界/待细分 | `/generated/vincent-van-gogh.webp` |
| 4 | Katsushika Hokusai | 葛饰北斋 | 东方美学：国画与浮世绘 | `/generated/katsushika-hokusai.webp` |
| 5 | Rembrandt | 伦勃朗 | 古典主义与文艺复兴 | `/generated/rembrandt.webp` |
| 6 | Salvador Dalí | 萨尔瓦多·达利 | 其他风格/混合跨界/待细分 | `/generated/salvador-dali.webp` |
| 7 | Wu Guanzhong | 吴冠中 | 东方美学：国画与浮世绘 | `/generated/wu-guanzhong.webp` |
| 8 | Qi Baishi | 齐白石 | 东方美学：国画与浮世绘 | `/generated/qi-baishi.webp` |
| 9 | Utagawa Hiroshige | 歌川广重 | 东方美学：国画与浮世绘 | `/generated/utagawa-hiroshige.webp` |
| 10 | Utagawa Kuniyoshi | 歌川国芳 | 东方美学：国画与浮世绘 | `/generated/utagawa-kuniyoshi.webp` |
| 11 | Utagawa Kunisada | 歌川国贞 | 东方美学：国画与浮世绘 | `/generated/utagawa-kunisada.webp` |
| 12 | Paul Gauguin | 保罗·高更 | 印象派与后印象派 | `/generated/paul-gauguin.webp` |
| 13 | Camille Pissarro | 卡米耶·毕沙罗 | 印象派与后印象派 | `/generated/camille-pissarro.webp` |
| 14 | Pierre-Auguste Renoir | 皮埃尔-奥古斯特·雷诺阿 | 印象派与后印象派 | `/generated/pierre-auguste-renoir.webp` |
| 15 | Edgar Degas | 埃德加·德加 | 印象派与后印象派 | `/generated/edgar-degas.webp` |
| 16 | Esther Pissarro | 埃丝特·毕沙罗 | 印象派与后印象派 | `/generated/esther-pissarro.webp` |
| 17 | Johannes Vermeer | 约翰内斯·维米尔 | 古典主义与文艺复兴 | `/generated/johannes-vermeer.webp` |
| 18 | Leonardo da Vinci | 列奥纳多·达·芬奇 | 古典主义与文艺复兴 | `/generated/leonardo-da-vinci.webp` |
| 19 | Michelangelo | 米开朗基罗 | 古典主义与文艺复兴 | `/generated/michelangelo.webp` |
| 20 | Sandro Botticelli | 桑德罗·波提切利 | 古典主义与文艺复兴 | `/generated/sandro-botticelli.webp` |
| 21 | Caravaggio | 卡拉瓦乔 | 古典主义与文艺复兴 | `/generated/caravaggio.webp` |
| 22 | Raphael Lacoste | 拉斐尔·拉科斯特 | 古典主义与文艺复兴 | `/generated/raphael-lacoste.webp` |
| 23 | Raphael Soyer | 拉斐尔·索耶 | 古典主义与文艺复兴 | `/generated/raphael-soyer.webp` |
| 24 | Titian | 提香 | 古典主义与文艺复兴 | `/generated/titian.webp` |
| 25 | Bernie Wrightson | 伯尼·赖特森 | 建筑设计与流动空间 | `/generated/bernie-wrightson.webp` |
| 26 | Zaha Hadid | 扎哈·哈迪德 | 建筑设计与流动空间 | `/generated/zaha-hadid.webp` |
| 27 | Randolph Caldecott | 伦道夫·凯迪克 | 建筑设计与流动空间 | `/generated/randolph-caldecott.webp` |
| 28 | Frank Gehry | 弗兰克·盖里 | 建筑设计与流动空间 | `/generated/frank-gehry.webp` |
| 29 | Frank Lloyd Wright | 弗兰克·劳德·赖特 | 建筑设计与流动空间 | `/generated/frank-lloyd-wright.webp` |
| 30 | Fernando Amorsolo | 费尔南多·阿莫索罗 | 建筑设计与流动空间 | `/generated/fernando-amorsolo.webp` |
| 31 | Le Corbusier | 勒·柯布西耶 | 建筑设计与流动空间 | `/generated/le-corbusier.webp` |
| 32 | Joseph Wright of Derby | 德比的约瑟夫·怀特 | 建筑设计与流动空间 | `/generated/joseph-wright-of-derby.webp` |
| 33 | James Jean | 简明 | 当代插画与数字绘画 | `/generated/james-jean.webp` |
| 34 | Ilya Kuvshinov | 伊利亚·库夫希诺夫 | 当代插画与数字绘画 | `/generated/ilya-kuvshinov.webp` |
| 35 | Alex Ross | 亚历克斯·罗斯 | 当代插画与数字绘画 | `/generated/alex-ross.webp` |
| 36 | Aries Moross | 阿里斯·莫罗斯 | 当代插画与数字绘画 | `/generated/aries-moross.webp` |
| 37 | Alex Gross | 亚历克斯·格罗斯 | 当代插画与数字绘画 | `/generated/alex-gross.webp` |
| 38 | Bob Ross | 鲍伯·鲁斯 | 当代插画与数字绘画 | `/generated/bob-ross.webp` |
| 39 | Dante Gabriel Rossetti | 但丁·加百列·罗塞蒂 | 当代插画与数字绘画 | `/generated/dante-gabriel-rossetti.webp` |
| 40 | Ansel Adams | 安塞尔·亚当斯 | 摄影与电影感叙事 | `/generated/ansel-adams.webp` |
| 41 | Tim Burton | 蒂姆·伯顿 | 摄影与电影感叙事 | `/generated/tim-burton.webp` |
| 42 | Wes Anderson | 韦斯·安德森 | 摄影与电影感叙事 | `/generated/wes-anderson.webp` |
| 43 | Arthur Adams | 阿瑟·亚当斯 | 摄影与电影感叙事 | `/generated/arthur-adams.webp` |
| 44 | Annie Leibovitz | 安妮·莱博维茨 | 摄影与电影感叙事 | `/generated/annie-leibovitz.webp` |
| 45 | Neal Adams | 尼尔·亚当斯 | 摄影与电影感叙事 | `/generated/neal-adams.webp` |
| 46 | Sebastião Salgado | 塞巴斯蒂昂·萨尔加多 | 摄影与电影感叙事 | `/generated/sebastiao-salgado.webp` |
| 47 | Makoto Shinkai | 新海诚 | 日式漫画与动画大师 | `/generated/makoto-shinkai.webp` |
| 48 | Akira Toriyama | 鸟山明 | 日式漫画与动画大师 | `/generated/akira-toriyama.webp` |
| 49 | Hayao Miyazaki | 宫崎骏 | 日式漫画与动画大师 | `/generated/hayao-miyazaki.webp` |
| 50 | Katsuhiro Otomo | 大友克洋 | 日式漫画与动画大师 | `/generated/katsuhiro-otomo.webp` |
| 51 | Ito Shinsui | 伊东深水 | 日式漫画与动画大师 | `/generated/ito-shinsui.webp` |
| 52 | Takehiko Inoue | 井上雄彦 | 日式漫画与动画大师 | `/generated/takehiko-inoue.webp` |
| 53 | Junji Ito | 伊藤润二 | 日式漫画与动画大师 | `/generated/junji-ito.webp` |
| 54 | Osamu Tezuka | 手冢治虫 | 日式漫画与动画大师 | `/generated/osamu-tezuka.webp` |
| 55 | Kazumasa Nagai | 永井一正 | 日式漫画与动画大师 | `/generated/kazumasa-nagai.webp` |
| 56 | Go Nagai | 永井豪 | 日式漫画与动画大师 | `/generated/go-nagai.webp` |
| 57 | Keith Haring | 凯斯·哈林 | 波普艺术与当代街头 | `/generated/keith-haring.webp` |
| 58 | Basquiat | 巴斯奎特 | 波普艺术与当代街头 | `/generated/basquiat.webp` |
| 59 | Andy Warhol | 安迪·沃霍尔 | 波普艺术与当代街头 | `/generated/andy-warhol.webp` |
| 60 | Lichtenstein | 罗伊·利希滕斯坦 | 波普艺术与当代街头 | `/generated/lichtenstein.webp` |
| 61 | Shepard Fairey | 谢泼德·费尔雷 | 波普艺术与当代街头 | `/generated/shepard-fairey.webp` |
| 62 | Ian McQue | 伊恩·麦奎 | 科幻、赛博朋克与概念设计 | `/generated/ian-mcque.webp` |
| 63 | Jean Giraud (Moebius) | 让·吉罗（墨比斯） | 科幻、赛博朋克与概念设计 | `/generated/jean-giraud-moebius.webp` |
| 64 | Syd Mead | 席德·米德 | 科幻、赛博朋克与概念设计 | `/generated/syd-mead.webp` |
| 65 | H.R. Giger | H. R. 吉格尔 | 科幻、赛博朋克与概念设计 | `/generated/h-r-giger.webp` |
| 66 | Alexander McQueen | 亚历山大·麦昆 | 科幻、赛博朋克与概念设计 | `/generated/alexander-mcqueen.webp` |
| 67 | Mead Schaeffer | 米德·谢弗 | 科幻、赛博朋克与概念设计 | `/generated/mead-schaeffer.webp` |
| 68 | J.C. Leyendecker | J. C. 莱恩德克 | 装饰艺术与黄金插画时代 | `/generated/j-c-leyendecker.webp` |
| 69 | Maxfield Parrish | 马克斯菲尔德·帕里什 | 装饰艺术与黄金插画时代 | `/generated/maxfield-parrish.webp` |
| 70 | Norman Rockwell | 诺曼·洛克威尔 | 装饰艺术与黄金插画时代 | `/generated/norman-rockwell.webp` |
| 71 | Frank Xavier Leyendecker | 弗兰克·泽维尔·莱恩德克 | 装饰艺术与黄金插画时代 | `/generated/frank-xavier-leyendecker.webp` |
| 72 | Aubrey Beardsley | 奥伯利·比亚兹莱 | 装饰艺术与黄金插画时代 | `/generated/aubrey-beardsley.webp` |
| 73 | Rockwell Kent | 罗克韦尔·肯特 | 装饰艺术与黄金插画时代 | `/generated/rockwell-kent.webp` |
| 74 | Rene Magritte | 勒内·马格里特 | 超现实主义 | `/generated/rene-magritte.webp` |
| 75 | Ernst Haeckel | 恩斯特·海克尔 | 超现实主义 | `/generated/ernst-haeckel.webp` |
| 76 | Ernst Haas | 恩斯特·哈斯 | 超现实主义 | `/generated/ernst-haas.webp` |
| 77 | Giorgio de Chirico | 乔治·德·基里科 | 超现实主义 | `/generated/giorgio-de-chirico.webp` |
| 78 | Ernst Fuchs | 恩斯特·福克斯 | 超现实主义 | `/generated/ernst-fuchs.webp` |
| 79 | Ernst Barlach | 恩斯特·巴拉赫 | 超现实主义 | `/generated/ernst-barlach.webp` |
| 80 | Max Ernst | 马克斯·恩斯特 | 超现实主义 | `/generated/max-ernst.webp` |
| 81 | Ernst Ludwig Kirchner | 恩斯特·路德维希·基希纳 | 超现实主义 | `/generated/ernst-ludwig-kirchner.webp` |
| 82 | Adrian Tomine | 阿德里安·托米内 | 其他风格/混合跨界/待细分 | `/generated/adrian-tomine.webp` |
| 83 | Daniel Arsham | 丹尼尔·阿尔轩 | 其他风格/混合跨界/待细分 | `/generated/daniel-arsham.webp` |
| 84 | Kawanabe Kyōsai | 河锅晓斋 | 其他风格/混合跨界/待细分 | `/generated/kawanabe-kyosai.webp` |
| 85 | A. J. Casson | A. J. 卡森 | 其他风格/混合跨界/待细分 | `/generated/a-j-casson.webp` |
| 86 | Beatrix Potter | 碧雅翠丝·波特 | 其他风格/混合跨界/待细分 | `/generated/beatrix-potter.webp` |
| 87 | Akihiko Yoshida | 吉田明彦 | 其他风格/混合跨界/待细分 | `/generated/akihiko-yoshida.webp` |
| 88 | E.H. Shepard | E. H. 谢泼德 | 其他风格/混合跨界/待细分 | `/generated/e-h-shepard.webp` |
| 89 | Ohara Koson | 小原古邨 | 其他风格/混合跨界/待细分 | `/generated/ohara-koson.webp` |
| 90 | Aaron Douglas | 亚伦·道格拉斯 | 其他风格/混合跨界/待细分 | `/generated/aaron-douglas.webp` |
| 91 | Hasui Kawase | 川濑巴水 | 其他风格/混合跨界/待细分 | `/generated/hasui-kawase.webp` |
| 92 | Albert Benois | 阿尔伯特·贝努瓦 | 其他风格/混合跨界/待细分 | `/generated/albert-benois.webp` |
| 93 | Albert Uderzo | 阿尔贝·乌德佐 | 其他风格/混合跨界/待细分 | `/generated/albert-uderzo.webp` |
| 94 | Adam Hughes | 亚当·休斯 | 其他风格/混合跨界/待细分 | `/generated/adam-hughes.webp` |
| 95 | Miyamoto Musashi | 宫本武藏 | 其他风格/混合跨界/待细分 | `/generated/miyamoto-musashi.webp` |
| 96 | W. Heath Robinson | W. 希思·罗宾逊 | 其他风格/混合跨界/待细分 | `/generated/w-heath-robinson.webp` |
| 97 | Edward Gorey | 爱德华·戈里 | 其他风格/混合跨界/待细分 | `/generated/edward-gorey.webp` |
| 98 | Grandma Moses | 摩西奶奶 | 其他风格/混合跨界/待细分 | `/generated/grandma-moses.webp` |
| 99 | Hiroshi Yoshida | 吉田博 | 其他风格/混合跨界/待细分 | `/generated/hiroshi-yoshida.webp` |
| 100 | Albert Joseph Moore | 阿尔伯特·约瑟夫·摩尔 | 其他风格/混合跨界/待细分 | `/generated/albert-joseph-moore.webp` |
| 101 | Beeple | 比普尔 | 其他风格/混合跨界/待细分 | `/generated/beeple.webp` |
| 102 | Franklin Booth | 富兰克林·布斯 | 其他风格/混合跨界/待细分 | `/generated/franklin-booth.webp` |
| 103 | George Barbier | 乔治·巴比耶 | 其他风格/混合跨界/待细分 | `/generated/george-barbier.webp` |
| 104 | Harrison Fisher | 哈里森·费舍尔 | 其他风格/混合跨界/待细分 | `/generated/harrison-fisher.webp` |
| 105 | Angus McKie | 安格斯·麦基 | 其他风格/混合跨界/待细分 | `/generated/angus-mckie.webp` |
| 106 | Chris Ware | 克里斯·韦尔 | 其他风格/混合跨界/待细分 | `/generated/chris-ware.webp` |
| 107 | Moto Hagio | 萩尾望都 | 其他风格/混合跨界/待细分 | `/generated/moto-hagio.webp` |
| 108 | Abbott Fuller Graves | 阿博特·富勒·格雷夫斯 | 其他风格/混合跨界/待细分 | `/generated/abbott-fuller-graves.webp` |
| 109 | Gabriel Pacheco | 加布里埃尔·帕切科 | 其他风格/混合跨界/待细分 | `/generated/gabriel-pacheco.webp` |
| 110 | Karl Blossfeldt | 卡尔·布洛斯菲尔特 | 其他风格/混合跨界/待细分 | `/generated/karl-blossfeldt.webp` |
| 111 | Tyrus Wong | 黄齐耀 | 其他风格/混合跨界/待细分 | `/generated/tyrus-wong.webp` |
| 112 | Zdzisław Beksiński | 兹齐斯瓦夫·贝克辛斯基 | 其他风格/混合跨界/待细分 | `/generated/zdzislaw-beksinski.webp` |
| 113 | Agnès Varda | 阿涅斯·瓦尔达 | 其他风格/混合跨界/待细分 | `/generated/agnes-varda.webp` |
| 114 | Andrew Wyeth | 安德鲁·怀斯 | 其他风格/混合跨界/待细分 | `/generated/andrew-wyeth.webp` |
| 115 | Bill Watterson | 比尔·沃特森 | 其他风格/混合跨界/待细分 | `/generated/bill-watterson.webp` |
| 116 | Caspar David Friedrich | 卡斯帕·大卫·弗里德里希 | 其他风格/混合跨界/待细分 | `/generated/caspar-david-friedrich.webp` |
| 117 | Edward Hopper | 爱德华·霍珀 | 其他风格/混合跨界/待细分 | `/generated/edward-hopper.webp` |
| 118 | Eyvind Earle | 艾文德·厄尔 | 其他风格/混合跨界/待细分 | `/generated/eyvind-earle.webp` |
| 119 | Frank Frazetta | 弗兰克·弗雷泽塔 | 其他风格/混合跨界/待细分 | `/generated/frank-frazetta.webp` |
| 120 | Gustav Klimt | 古斯塔夫·克里姆特 | 其他风格/混合跨界/待细分 | `/generated/gustav-klimt.webp` |
| 121 | Henri Matisse | 亨利·马蒂斯 | 其他风格/混合跨界/待细分 | `/generated/henri-matisse.webp` |
| 122 | James Abbott McNeill Whistler | 詹姆斯·阿博特·麦克尼尔·惠斯勒 | 其他风格/混合跨界/待细分 | `/generated/james-abbott-mcneill-whistler.webp` |
| 123 | John Singer Sargent | 约翰·辛格·萨金特 | 其他风格/混合跨界/待细分 | `/generated/john-singer-sargent.webp` |
| 124 | M.C. Escher | M. C. 埃舍尔 | 其他风格/混合跨界/待细分 | `/generated/m-c-escher.webp` |
| 125 | Marc Chagall | 马克·夏加尔 | 其他风格/混合跨界/待细分 | `/generated/marc-chagall.webp` |
| 126 | Pablo Picasso | 巴勃罗·毕加索 | 其他风格/混合跨界/待细分 | `/generated/pablo-picasso.webp` |
| 127 | Satoshi Kon | 今敏 | 其他风格/混合跨界/待细分 | `/generated/satoshi-kon.webp` |
| 128 | Winslow Homer | 温斯洛·霍默 | 其他风格/混合跨界/待细分 | `/generated/winslow-homer.webp` |
| 129 | Yoshitaka Amano | 天野喜孝 | 其他风格/混合跨界/待细分 | `/generated/yoshitaka-amano.webp` |
| 130 | Agnes Martin | 艾格尼丝·马丁 | 其他风格/混合跨界/待细分 | `/generated/agnes-martin.webp` |
| 131 | Alberto Giacometti | 阿尔贝托·贾科梅蒂 | 其他风格/混合跨界/待细分 | `/generated/alberto-giacometti.webp` |
| 132 | Aleksandr Deyneka | 亚历山大·杰伊涅卡 | 其他风格/混合跨界/待细分 | `/generated/aleksandr-deyneka.webp` |
| 133 | Alexander Calder | 亚历山大·考尔德 | 其他风格/混合跨界/待细分 | `/generated/alexander-calder.webp` |
| 134 | Alice Neel | 爱丽丝·尼尔 | 其他风格/混合跨界/待细分 | `/generated/alice-neel.webp` |
| 135 | Amedeo Modigliani | 阿梅代奥·莫迪利亚尼 | 其他风格/混合跨界/待细分 | `/generated/amedeo-modigliani.webp` |
| 136 | Annibale Carracci | 安尼巴莱·卡拉奇 | 其他风格/混合跨界/待细分 | `/generated/annibale-carracci.webp` |
| 137 | Aristide Maillol | 阿里斯蒂德·马约尔 | 其他风格/混合跨界/待细分 | `/generated/aristide-maillol.webp` |
| 138 | Arshile Gorky | 阿希尔·戈尔基 | 其他风格/混合跨界/待细分 | `/generated/arshile-gorky.webp` |
| 139 | August Rodin | 奥古斯特·罗丹 | 其他风格/混合跨界/待细分 | `/generated/august-rodin.webp` |
| 140 | Auguste Macke | 奥古斯特·马克 | 其他风格/混合跨界/待细分 | `/generated/auguste-macke.webp` |
| 141 | Balthus | 巴尔蒂斯 | 其他风格/混合跨界/待细分 | `/generated/balthus.webp` |
| 142 | Barbara Hepworth | 芭芭拉·赫普沃斯 | 其他风格/混合跨界/待细分 | `/generated/barbara-hepworth.webp` |
| 143 | Barnett Newman | 巴尼特·纽曼 | 其他风格/混合跨界/待细分 | `/generated/barnett-newman.webp` |
| 144 | Ben Shahn | 本·沙恩 | 其他风格/混合跨界/待细分 | `/generated/ben-shahn.webp` |
| 145 | Berthe Morisot | 贝尔特·莫里索 | 其他风格/混合跨界/待细分 | `/generated/berthe-morisot.webp` |
| 146 | Bill Viola | 比尔·维奥拉 | 其他风格/混合跨界/待细分 | `/generated/bill-viola.webp` |
| 147 | Blexbolex | 布莱克斯博莱克斯 | 其他风格/混合跨界/待细分 | `/generated/blexbolex.webp` |
| 148 | Candido Portinari | 坎迪多·波尔蒂纳里 | 其他风格/混合跨界/待细分 | `/generated/candido-portinari.webp` |
| 149 | Carel Willink | 卡雷尔·威林克 | 其他风格/混合跨界/待细分 | `/generated/carel-willink.webp` |
| 150 | Catherine Opie | 凯瑟琳·奥佩 | 其他风格/混合跨界/待细分 | `/generated/catherine-opie.webp` |
| 151 | Charles Burchfield | 查尔斯·伯奇菲尔德 | 其他风格/混合跨界/待细分 | `/generated/charles-burchfield.webp` |
| 152 | Charles Rennie Mackintosh | 查尔斯·雷尼·麦金托什 | 其他风格/混合跨界/待细分 | `/generated/charles-rennie-mackintosh.webp` |
| 153 | Childe Hassam | 蔡尔德·哈萨姆 | 其他风格/混合跨界/待细分 | `/generated/childe-hassam.webp` |
| 154 | Naoki Urasawa | 浦泽直树 | 其他风格/混合跨界/待细分 | `/generated/naoki-urasawa.webp` |
| 155 | Hirohiko Araki | 荒木飞吕彦 | 其他风格/混合跨界/待细分 | `/generated/hirohiko-araki.webp` |
| 156 | Alexei Savrasov | 阿列克谢·萨夫拉索夫 | 其他风格/混合跨界/待细分 | `/generated/alexei-savrasov.webp` |
| 157 | Eiichiro Oda | 尾田荣一郎 | 其他风格/混合跨界/待细分 | `/generated/eiichiro-oda.webp` |
| 158 | Suzuki Harunobu | 铃木春信 | 其他风格/混合跨界/待细分 | `/generated/suzuki-harunobu.webp` |
| 159 | Hajime Isayama | 谏山创 | 其他风格/混合跨界/待细分 | `/generated/hajime-isayama.webp` |
| 160 | Yoshiyuki Tomino | 富野由悠季 | 其他风格/混合跨界/待细分 | `/generated/yoshiyuki-tomino.webp` |
| 161 | Kinuko Craft | クラフト坚子 | 其他风格/混合跨界/待细分 | `/generated/kinuko-craft.webp` |
| 162 | Mondrian | 皮特·蒙德里安 | 其他风格/混合跨界/待细分 | `/generated/mondrian.webp` |
| 163 | Mamoru Oshii | 押井守 | 其他风格/混合跨界/待细分 | `/generated/mamoru-oshii.webp` |
| 164 | William Morris | 威廉·莫里斯 | 其他风格/混合跨界/待细分 | `/generated/william-morris.webp` |
| 165 | Francis Picabia | 弗朗西斯·皮卡比亚 | 其他风格/混合跨界/待细分 | `/generated/francis-picabia.webp` |
| 166 | H.P. Lovecraft | H.P. 洛夫克拉夫特 | 其他风格/混合跨界/待细分 | `/generated/h-p-lovecraft.webp` |
| 167 | Nicolas Poussin | 尼古拉·普桑 | 其他风格/混合跨界/待细分 | `/generated/nicolas-poussin.webp` |
| 168 | Utamaro | 喜多川歌麿 | 其他风格/混合跨界/待细分 | `/generated/utamaro.webp` |
| 169 | Élisabeth Vigée Le Brun | 维热·勒布伦 | 其他风格/混合跨界/待细分 | `/generated/elisabeth-vigee-le-brun.webp` |
| 170 | John Martin | 约翰·马丁 | 其他风格/混合跨界/待细分 | `/generated/john-martin.webp` |
| 171 | Louis Icart | 路易·艾卡 | 其他风格/混合跨界/待细分 | `/generated/louis-icart.webp` |
| 172 | Matt Groening | 马特·格勒宁 | 其他风格/混合跨界/待细分 | `/generated/matt-groening.webp` |
| 173 | Jean Arp | 让·阿尔普 | 其他风格/混合跨界/待细分 | `/generated/jean-arp.webp` |
| 174 | Adolph Menzel | 阿道夫·门采尔 | 其他风格/混合跨界/待细分 | `/generated/adolph-menzel.webp` |
| 175 | Albert Bierstadt | 阿尔伯特·比尔施塔特 | 其他风格/混合跨界/待细分 | `/generated/albert-bierstadt.webp` |
| 176 | Camille Corot | 简·巴蒂斯特·卡米耶·柯罗 | 其他风格/混合跨界/待细分 | `/generated/camille-corot.webp` |
| 177 | Constantin Brancusi | 康斯坦丁·布朗库西 | 其他风格/混合跨界/待细分 | `/generated/constantin-brancusi.webp` |
| 178 | Don Bluth | 唐·布鲁斯 | 其他风格/混合跨界/待细分 | `/generated/don-bluth.webp` |
| 179 | Edvard Munch | 爱德华·蒙克 | 其他风格/混合跨界/待细分 | `/generated/edvard-munch.webp` |
| 180 | Henri de Toulouse-Lautrec | 亨利·德·图卢兹-罗特列克 | 其他风格/混合跨界/待细分 | `/generated/henri-de-toulouse-lautrec.webp` |
| 181 | Ivan Bilibin | 伊万·比里宾 | 其他风格/混合跨界/待细分 | `/generated/ivan-bilibin.webp` |
| 182 | Jackson Pollock | 积逊·波洛克 | 其他风格/混合跨界/待细分 | `/generated/jackson-pollock.webp` |
| 183 | James Ensor | 詹姆斯·恩索尔 | 其他风格/混合跨界/待细分 | `/generated/james-ensor.webp` |
| 184 | Jamie Hewlett | 杰米·休利特 | 其他风格/混合跨界/待细分 | `/generated/jamie-hewlett.webp` |
| 185 | Jean-Honore Fragonard | 让-奥诺雷·弗拉戈纳尔 | 其他风格/混合跨界/待细分 | `/generated/jean-honore-fragonard.webp` |
| 186 | John Currin | 约翰·柯林 | 其他风格/混合跨界/待细分 | `/generated/john-currin.webp` |
| 187 | Shintaro Kago | 驾笼真太郎 | 其他风格/混合跨界/待细分 | `/generated/shintaro-kago.webp` |
| 188 | Sonia Delaunay | 索尼娅·德劳内 | 其他风格/混合跨界/待细分 | `/generated/sonia-delaunay.webp` |
| 189 | Takeshi Obata | 小畑健 | 其他风格/混合跨界/待细分 | `/generated/takeshi-obata.webp` |
| 190 | Norman Foster | 诺曼·福斯特 | 其他风格/混合跨界/待细分 | `/generated/norman-foster.webp` |
| 191 | Andrei Rublev | 安德烈·鲁布烈夫 | 其他风格/混合跨界/待细分 | `/generated/andrei-rublev.webp` |
| 192 | Donato Giancola | 多纳托·贾恩科拉 | 其他风格/混合跨界/待细分 | `/generated/donato-giancola.webp` |
| 193 | Frans Hals | 弗兰斯·哈尔斯 | 其他风格/混合跨界/待细分 | `/generated/frans-hals.webp` |
| 194 | Josef Albers | 约瑟夫·阿尔伯斯 | 其他风格/混合跨界/待细分 | `/generated/josef-albers.webp` |
| 195 | Karl Friedrich Schinkel | 卡尔·弗里德里希·申克尔 | 其他风格/混合跨界/待细分 | `/generated/karl-friedrich-schinkel.webp` |
| 196 | Kazuo Koike | 小池一夫 | 其他风格/混合跨界/待细分 | `/generated/kazuo-koike.webp` |
| 197 | Maurice Sendak | 莫里斯·桑达克 | 其他风格/混合跨界/待细分 | `/generated/maurice-sendak.webp` |
| 198 | Maurizio Cattelan | 毛里齐奥·卡特兰 | 其他风格/混合跨界/待细分 | `/generated/maurizio-cattelan.webp` |
| 199 | Milton Avery | 米尔顿·艾弗里 | 其他风格/混合跨界/待细分 | `/generated/milton-avery.webp` |
| 200 | Ralph McQuarrie | 拉尔夫·麦考瑞 | 其他风格/混合跨界/待细分 | `/generated/ralph-mcquarrie.webp` |
| 201 | Bada Shanren | 八大山人 | 其他风格/混合跨界/待细分 | `/generated/bada-shanren.webp` |
| 202 | Angelica Kauffmann | 安杰利卡·考夫曼 | 其他风格/混合跨界/待细分 | `/generated/angelica-kauffmann.webp` |
| 203 | Bernardo Bellotto | 贝尔纳多·贝洛托 | 其他风格/混合跨界/待细分 | `/generated/bernardo-bellotto.webp` |
| 204 | Boris Vallejo | 鲍里斯·瓦莱约 | 其他风格/混合跨界/待细分 | `/generated/boris-vallejo.webp` |
| 205 | Clara Peeters | 克拉拉·佩特斯 | 其他风格/混合跨界/待细分 | `/generated/clara-peeters.webp` |
| 206 | François Boucher | 弗朗索瓦·布歇 | 其他风格/混合跨界/待细分 | `/generated/francois-boucher.webp` |
| 207 | Henry Darger | 亨利·达格 | 其他风格/混合跨界/待细分 | `/generated/henry-darger.webp` |
| 208 | Ivan Shishkin | 伊凡·希施金 | 其他风格/混合跨界/待细分 | `/generated/ivan-shishkin.webp` |
| 209 | John Bauer | 约翰·鲍尔 | 其他风格/混合跨界/待细分 | `/generated/john-bauer.webp` |
| 210 | Sergio Toppi | 塞尔吉奥·托皮 | 其他风格/混合跨界/待细分 | `/generated/sergio-toppi.webp` |
| 211 | Shaun Tan | 陈志勇 | 其他风格/混合跨界/待细分 | `/generated/shaun-tan.webp` |
| 212 | Walter Crane | 沃尔特·克兰 | 其他风格/混合跨界/待细分 | `/generated/walter-crane.webp` |
| 213 | Richard Rogers | 理查德·罗杰斯 | 其他风格/混合跨界/待细分 | `/generated/richard-rogers.webp` |
| 214 | Albrecht Dürer | 阿尔布雷希特·丢勒 | 其他风格/混合跨界/待细分 | `/generated/albrecht-durer.webp` |
| 215 | Andrea Mantegna | 安德烈亚·曼特尼亚 | 其他风格/混合跨界/待细分 | `/generated/andrea-mantegna.webp` |
| 216 | Boris Kustodiev | 鲍里斯·库斯托季耶夫 | 其他风格/混合跨界/待细分 | `/generated/boris-kustodiev.webp` |
| 217 | David Finch | 大卫·芬奇 | 其他风格/混合跨界/待细分 | `/generated/david-finch.webp` |
| 218 | Édouard Manet | 爱德华·马奈 | 其他风格/混合跨界/待细分 | `/generated/edouard-manet.webp` |
| 219 | George Bellows | 乔治·贝洛斯 | 其他风格/混合跨界/待细分 | `/generated/george-bellows.webp` |
| 220 | Kazuo Umezu | 楳图一雄 | 其他风格/混合跨界/待细分 | `/generated/kazuo-umezu.webp` |
| 221 | M.W. Kaluta | 迈克尔·威廉·卡鲁塔 | 其他风格/混合跨界/待细分 | `/generated/m-w-kaluta.webp` |
| 222 | Mary Cassatt | 玛丽·卡萨特 | 其他风格/混合跨界/待细分 | `/generated/mary-cassatt.webp` |
| 223 | Milton Caniff | 米尔顿·卡尼夫 | 其他风格/混合跨界/待细分 | `/generated/milton-caniff.webp` |
| 224 | teamLab | 数字艺术团队 | 其他风格/混合跨界/待细分 | `/generated/teamlab.webp` |
| 225 | Wassily Kandinsky | 瓦西里·康定斯基 | 其他风格/混合跨界/待细分 | `/generated/wassily-kandinsky.webp` |
| 226 | Will Eisner | 威尔·埃斯纳 | 其他风格/混合跨界/待细分 | `/generated/will-eisner.webp` |
| 227 | Paul Gustave Doré | 保罗·古斯塔夫·多雷 | 其他风格/混合跨界/待细分 | `/generated/paul-gustave-dore.webp` |
| 228 | Giuseppe Arcimboldo | 朱塞佩·阿尔钦博托 | 其他风格/混合跨界/待细分 | `/generated/giuseppe-arcimboldo.webp` |
| 229 | Grant Wood | 格兰特·伍德 | 其他风格/混合跨界/待细分 | `/generated/grant-wood.webp` |
| 230 | Kim Jung Gi | 金政基 | 其他风格/混合跨界/待细分 | `/generated/kim-jung-gi.webp` |
| 231 | Lee Krasner | 李·克拉斯纳 | 其他风格/混合跨界/待细分 | `/generated/lee-krasner.webp` |
| 232 | Marie Laurencin | 玛丽·劳伦琴 | 其他风格/混合跨界/待细分 | `/generated/marie-laurencin.webp` |
| 233 | Massimo Vignelli | 马西莫·维涅里 | 其他风格/混合跨界/待细分 | `/generated/massimo-vignelli.webp` |
| 234 | N.C. Wyeth | N.C. 怀斯 | 其他风格/混合跨界/待细分 | `/generated/n-c-wyeth.webp` |
| 235 | Nobuyoshi Araki | 荒木经惟 | 其他风格/混合跨界/待细分 | `/generated/nobuyoshi-araki.webp` |
| 236 | Noriyoshi Ohrai | 生赖范义 | 其他风格/混合跨界/待细分 | `/generated/noriyoshi-ohrai.webp` |
| 237 | Robert Crumb | 罗伯特·克鲁姆 | 其他风格/混合跨界/待细分 | `/generated/robert-crumb.webp` |
| 238 | Robert Rauschenberg | 罗伯特·劳森伯格 | 其他风格/混合跨界/待细分 | `/generated/robert-rauschenberg.webp` |
| 239 | Rufino Tamayo | 鲁菲诺·塔马约 | 其他风格/混合跨界/待细分 | `/generated/rufino-tamayo.webp` |
| 240 | Sam Kieth | 山姆·凯斯 | 其他风格/混合跨界/待细分 | `/generated/sam-kieth.webp` |
| 241 | Vanessa Bell | 瓦妮莎·贝尔 | 其他风格/混合跨界/待细分 | `/generated/vanessa-bell.webp` |
| 242 | William-Adolphe Bouguereau | 威廉·阿道夫·布格罗 | 其他风格/混合跨界/待细分 | `/generated/william-adolphe-bouguereau.webp` |
| 243 | Ara Güler | 阿拉·古勒 | 其他风格/混合跨界/待细分 | `/generated/ara-guler.webp` |
| 244 | I.M. Pei | 贝聿铭 | 其他风格/混合跨界/待细分 | `/generated/i-m-pei.webp` |
| 245 | Konstantin Melnikov | 康斯坦丁·梅尔尼科夫 | 其他风格/混合跨界/待细分 | `/generated/konstantin-melnikov.webp` |
| 246 | LeRoy Neiman | 勒罗伊·内曼 | 其他风格/混合跨界/待细分 | `/generated/leroy-neiman.webp` |
| 247 | Affandi | 阿凡迪 | 其他风格/混合跨界/待细分 | `/generated/affandi.webp` |
| 248 | Ambrosius Benson | 安布罗修斯·本森 | 其他风格/混合跨界/待细分 | `/generated/ambrosius-benson.webp` |
| 249 | Charles Addams | 查尔斯·亚当斯 | 其他风格/混合跨界/待细分 | `/generated/charles-addams.webp` |
| 250 | Christian Lacroix | 克里斯汀·拉克鲁瓦 | 其他风格/混合跨界/待细分 | `/generated/christian-lacroix.webp` |
| 251 | Cindy Sherman | 辛迪·舍曼 | 其他风格/混合跨界/待细分 | `/generated/cindy-sherman.webp` |
| 252 | Clyde Caldwell | 克莱德·考德威尔 | 其他风格/混合跨界/待细分 | `/generated/clyde-caldwell.webp` |
| 253 | Édouard Vuillard | 爱德华·维亚尔 | 其他风格/混合跨界/待细分 | `/generated/edouard-vuillard.webp` |
| 254 | Émile Bernard | 埃米尔·伯纳德 | 其他风格/混合跨界/待细分 | `/generated/emile-bernard.webp` |
| 255 | Eugene Delacroix | 欧仁·德拉克罗瓦 | 其他风格/混合跨界/待细分 | `/generated/eugene-delacroix.webp` |
| 256 | Fernand Khnopff | 费尔南·克罗夫 | 其他风格/混合跨界/待细分 | `/generated/fernand-khnopff.webp` |
| 257 | Fra Angelico | 安杰利科修士 | 其他风格/混合跨界/待细分 | `/generated/fra-angelico.webp` |
| 258 | George B. Bridgman | 乔治·伯里曼 | 其他风格/混合跨界/待细分 | `/generated/george-b-bridgman.webp` |
| 259 | Grayson Perry | 格雷森·佩里 | 其他风格/混合跨界/待细分 | `/generated/grayson-perry.webp` |
| 260 | Hans Holbein the Younger | 小汉斯·霍尔拜因 | 其他风格/混合跨界/待细分 | `/generated/hans-holbein-the-younger.webp` |
| 261 | Hieronymus Bosch | 希罗尼穆斯·波希 | 其他风格/混合跨界/待细分 | `/generated/hieronymus-bosch.webp` |
| 262 | Jan van Eyck | 扬·凡·艾克 | 其他风格/混合跨界/待细分 | `/generated/jan-van-eyck.webp` |
| 263 | Jean Delville | 让·德尔维尔 | 其他风格/混合跨界/待细分 | `/generated/jean-delville.webp` |
| 264 | Jean-Antoine Watteau | 让-安托万·华托 | 其他风格/混合跨界/待细分 | `/generated/jean-antoine-watteau.webp` |
| 265 | Joaquín Sorolla | 华金·索罗拉 | 其他风格/混合跨界/待细分 | `/generated/joaquin-sorolla.webp` |
| 266 | John William Waterhouse | 约翰·威廉·沃特豪斯 | 其他风格/混合跨界/待细分 | `/generated/john-william-waterhouse.webp` |
| 267 | José Guadalupe Posada | 何塞·瓜达卢佩·波萨达 | 其他风格/混合跨界/待细分 | `/generated/jose-guadalupe-posada.webp` |
| 268 | Kevin Eastman | 凯文·伊斯曼 | 其他风格/混合跨界/待细分 | `/generated/kevin-eastman.webp` |
| 269 | Leonard Baskin | 伦纳德·巴斯金 | 其他风格/混合跨界/待细分 | `/generated/leonard-baskin.webp` |
| 270 | Mikhail Larionov | 米哈伊尔·拉里奥诺夫 | 其他风格/混合跨界/待细分 | `/generated/mikhail-larionov.webp` |
| 271 | Otto Dix | 奥托·迪克斯 | 其他风格/混合跨界/待细分 | `/generated/otto-dix.webp` |
| 272 | Pierre Puvis de Chavannes | 皮埃尔·皮维·德·夏凡纳 | 其他风格/混合跨界/待细分 | `/generated/pierre-puvis-de-chavannes.webp` |
| 273 | Robert Delaunay | 罗伯特·德劳内 | 其他风格/混合跨界/待细分 | `/generated/robert-delaunay.webp` |
| 274 | Ryohei Hase | 长谷良平 | 其他风格/混合跨界/待细分 | `/generated/ryohei-hase.webp` |
| 275 | Thomas Gainsborough | 托马斯·庚斯博罗 | 其他风格/混合跨界/待细分 | `/generated/thomas-gainsborough.webp` |
| 276 | Tintoretto | 丁托列托 | 其他风格/混合跨界/待细分 | `/generated/tintoretto.webp` |
| 277 | William Hogarth | 威廉·霍加斯 | 其他风格/混合跨界/待细分 | `/generated/william-hogarth.webp` |
| 278 | Arnold Newman | 阿诺德·纽曼 | 其他风格/混合跨界/待细分 | `/generated/arnold-newman.webp` |
| 279 | Marcel Breuer | 马塞尔·布劳耶 | 其他风格/混合跨界/待细分 | `/generated/marcel-breuer.webp` |
| 280 | Gino Severini | 吉诺·塞弗里尼 | 其他风格/混合跨界/待细分 | `/generated/gino-severini.webp` |
| 281 | Maurice Denis | 毛里斯·丹尼斯 | 其他风格/混合跨界/待细分 | `/generated/maurice-denis.webp` |
| 282 | Marcel Duchamp | 马塞尔·杜尚 | 其他风格/混合跨界/待细分 | `/generated/marcel-duchamp.webp` |
| 283 | Hans Baldung | 汉斯·鲍尔冬 | 其他风格/混合跨界/待细分 | `/generated/hans-baldung.webp` |
| 284 | Carlo Crivelli | 卡洛·克里韦利 | 其他风格/混合跨界/待细分 | `/generated/carlo-crivelli.webp` |
| 285 | Clive Barker | 克莱夫·巴克 | 其他风格/混合跨界/待细分 | `/generated/clive-barker.webp` |
| 286 | Honoré Daumier | 奥诺雷·杜米埃 | 其他风格/混合跨界/待细分 | `/generated/honore-daumier.webp` |
| 287 | Isaac Levitan | 伊萨克·列维坦 | 其他风格/混合跨界/待细分 | `/generated/isaac-levitan.webp` |
| 288 | J.M.W. Turner | J.M.W. 特纳 | 其他风格/混合跨界/待细分 | `/generated/j-m-w-turner.webp` |
| 289 | Jacques-Louis David | 雅克-路易·大卫 | 其他风格/混合跨界/待细分 | `/generated/jacques-louis-david.webp` |
| 290 | Joshua Reynolds | 乔舒亚·雷诺兹 | 其他风格/混合跨界/待细分 | `/generated/joshua-reynolds.webp` |
| 291 | Jusepe de Ribera | 朱塞佩·德·里贝拉 | 其他风格/混合跨界/待细分 | `/generated/jusepe-de-ribera.webp` |
| 292 | Luca Giordano | 卢卡·焦尔达诺 | 其他风格/混合跨界/待细分 | `/generated/luca-giordano.webp` |
| 293 | Masaccio | 马萨乔 | 其他风格/混合跨界/待细分 | `/generated/masaccio.webp` |
| 294 | Matthäus Merian the Elder | 老马特乌斯·梅里安 | 其他风格/混合跨界/待细分 | `/generated/matthaus-merian-the-elder.webp` |
| 295 | Odilon Redon | 奥迪隆·雷东 | 其他风格/混合跨界/待细分 | `/generated/odilon-redon.webp` |
| 296 | Oskar Kokoschka | 奥斯卡·柯克西卡 | 其他风格/混合跨界/待细分 | `/generated/oskar-kokoschka.webp` |
| 297 | Patricia Piccinini | 帕特里夏·皮奇尼尼 | 其他风格/混合跨界/待细分 | `/generated/patricia-piccinini.webp` |
| 298 | Pieter Bruegel | 彼得·勃鲁盖尔 | 其他风格/混合跨界/待细分 | `/generated/pieter-bruegel.webp` |
| 299 | Pieter Claesz | 彼得·克拉斯 | 其他风格/混合跨界/待细分 | `/generated/pieter-claesz.webp` |
| 300 | Steve Dillon | 史蒂夫·迪龙 | 其他风格/混合跨界/待细分 | `/generated/steve-dillon.webp` |
| 301 | Theophile Steinlen | 特奥菲尔·斯坦伦 | 其他风格/混合跨界/待细分 | `/generated/theophile-steinlen.webp` |
| 302 | Warwick Goble | 沃里克·戈布尔 | 其他风格/混合跨界/待细分 | `/generated/warwick-goble.webp` |
| 303 | Zinaida Serebriakova | 齐娜伊达·谢列布里亚科娃 | 其他风格/混合跨界/待细分 | `/generated/zinaida-serebriakova.webp` |
| 304 | Bert Stern | 伯特·斯特恩 | 其他风格/混合跨界/待细分 | `/generated/bert-stern.webp` |
| 305 | W. Eugene Smith | W. 尤金·史密斯 | 其他风格/混合跨界/待细分 | `/generated/w-eugene-smith.webp` |
| 306 | Isamu Noguchi | 野口勇 | 其他风格/混合跨界/待细分 | `/generated/isamu-noguchi.webp` |
| 307 | Victor Horta | 维克多·奥塔 | 其他风格/混合跨界/待细分 | `/generated/victor-horta.webp` |
| 308 | Frans Masereel | 法朗士·麦绥莱勒 | 其他风格/混合跨界/待细分 | `/generated/frans-masereel.webp` |
| 309 | Anna Ancher | 安娜·安恰尔 | 其他风格/混合跨界/待细分 | `/generated/anna-ancher.webp` |
| 310 | Anthony van Dyck | 安东尼·范·戴克 | 其他风格/混合跨界/待细分 | `/generated/anthony-van-dyck.webp` |
| 311 | Claude Lorrain | 克劳德·洛兰 | 其他风格/混合跨界/待细分 | `/generated/claude-lorrain.webp` |
| 312 | Diego Velázquez | 委拉斯开兹 | 其他风格/混合跨界/待细分 | `/generated/diego-velazquez.webp` |
| 313 | El Greco | 格列柯 | 其他风格/混合跨界/待细分 | `/generated/el-greco.webp` |
| 314 | Frederic Bazille | 弗雷德里克·巴齐耶 | 其他风格/混合跨界/待细分 | `/generated/frederic-bazille.webp` |
| 315 | George Frederic Watts | 乔治·弗雷德里克·瓦茨 | 其他风格/混合跨界/待细分 | `/generated/george-frederic-watts.webp` |
| 316 | George Inness | 乔治·英尼斯 | 其他风格/混合跨界/待细分 | `/generated/george-inness.webp` |
| 317 | Georges de La Tour | 乔治·德·拉·图尔 | 其他风格/混合跨界/待细分 | `/generated/georges-de-la-tour.webp` |
| 318 | Giotto Di Bondone | 乔托·迪·邦多纳 | 其他风格/混合跨界/待细分 | `/generated/giotto-di-bondone.webp` |
| 319 | Henry Fuseli | 亨利·富塞利 | 其他风格/混合跨界/待细分 | `/generated/henry-fuseli.webp` |
| 320 | Jacques Callot | 雅克·卡洛 | 其他风格/混合跨界/待细分 | `/generated/jacques-callot.webp` |
| 321 | James Gillray | 詹姆斯·吉尔雷 | 其他风格/混合跨界/待细分 | `/generated/james-gillray.webp` |
| 322 | John Everett Millais | 约翰·艾佛雷特·米莱 | 其他风格/混合跨界/待细分 | `/generated/john-everett-millais.webp` |
| 323 | Kuzma Petrov-Vodkin | 库兹马·彼得罗夫-沃德金 | 其他风格/混合跨界/待细分 | `/generated/kuzma-petrov-vodkin.webp` |
| 324 | Marjane Satrapi | 玛赞·莎塔碧 | 其他风格/混合跨界/待细分 | `/generated/marjane-satrapi.webp` |
| 325 | Peter Paul Rubens | 彼得·保罗·鲁班斯 | 其他风格/混合跨界/待细分 | `/generated/peter-paul-rubens.webp` |
| 326 | Saul Bass | 索尔·巴斯 | 其他风格/混合跨界/待细分 | `/generated/saul-bass.webp` |
| 327 | Sir John Tenniel | 约翰·坦尼尔爵士 | 其他风格/混合跨界/待细分 | `/generated/sir-john-tenniel.webp` |
| 328 | Wally Wood | 沃利·伍德 | 其他风格/混合跨界/待细分 | `/generated/wally-wood.webp` |
| 329 | Louis Kahn | 路易·康 | 其他风格/混合跨界/待细分 | `/generated/louis-kahn.webp` |
| 330 | Ludwig Mies van der Rohe | 路德维希·密斯·凡·德·罗 | 其他风格/混合跨界/待细分 | `/generated/ludwig-mies-van-der-rohe.webp` |
| 331 | Emil Nolde | 埃米尔·诺尔德 | 其他风格/混合跨界/待细分 | `/generated/emil-nolde.webp` |
| 332 | William Blake | 威廉·布莱克 | 其他风格/混合跨界/待细分 | `/generated/william-blake.webp` |
| 333 | Francisco de Goya | 弗朗西斯科·德·戈雅 | 其他风格/混合跨界/待细分 | `/generated/francisco-de-goya.webp` |
| 334 | Bartolomé Esteban Murillo | 巴托洛梅·埃斯特万·穆里略 | 其他风格/混合跨界/待细分 | `/generated/bartolome-esteban-murillo.webp` |
| 335 | Edmund Leighton | 爱德蒙·莱顿 | 其他风格/混合跨界/待细分 | `/generated/edmund-leighton.webp` |
| 336 | Edward Burne-Jones | 爱德华·伯恩-琼斯 | 其他风格/混合跨界/待细分 | `/generated/edward-burne-jones.webp` |
| 337 | Franz Xaver Winterhalter | 弗朗兹·克萨韦尔·温特哈尔特 | 其他风格/混合跨界/待细分 | `/generated/franz-xaver-winterhalter.webp` |
| 338 | Frederic Leighton | 弗雷德里克·雷顿 | 其他风格/混合跨界/待细分 | `/generated/frederic-leighton.webp` |
| 339 | Gabriele Münter | 加布里埃莱·明特尔 | 其他风格/混合跨界/待细分 | `/generated/gabriele-munter.webp` |
| 340 | Germaine Dulac | 谢尔曼·杜拉克 | 其他风格/混合跨界/待细分 | `/generated/germaine-dulac.webp` |
| 341 | Giorgio Barbarelli da Castelfranco | 乔尔乔内 | 其他风格/混合跨界/待细分 | `/generated/giorgio-barbarelli-da-castelfranco.webp` |
| 342 | Howard Pyle | 霍华德·派尔 | 其他风格/混合跨界/待细分 | `/generated/howard-pyle.webp` |
| 343 | Jacopo Bassano | 雅各布·巴萨诺 | 其他风格/混合跨界/待细分 | `/generated/jacopo-bassano.webp` |
| 344 | Jean-Léon Gérôme | 让-莱昂·热罗姆 | 其他风格/混合跨界/待细分 | `/generated/jean-leon-gerome.webp` |
| 345 | Jim Henson | 吉姆·亨森 | 其他风格/混合跨界/待细分 | `/generated/jim-henson.webp` |
| 346 | John Constable | 约翰·康斯特勃 | 其他风格/混合跨界/待细分 | `/generated/john-constable.webp` |
| 347 | Lawrence Alma-Tadema | 劳伦斯·阿尔玛-塔德玛 | 其他风格/混合跨界/待细分 | `/generated/lawrence-alma-tadema.webp` |
| 348 | Max Beckmann | 马克斯·贝克曼 | 其他风格/混合跨界/待细分 | `/generated/max-beckmann.webp` |
| 349 | Paolo Veronese | 保罗·委罗内塞 | 其他风格/混合跨界/待细分 | `/generated/paolo-veronese.webp` |
| 350 | Paula Modersohn-Becker | 保拉·莫德松-贝克尔 | 其他风格/混合跨界/待细分 | `/generated/paula-modersohn-becker.webp` |
| 351 | Piero della Francesca | 皮耶罗·德拉·弗朗切斯卡 | 其他风格/混合跨界/待细分 | `/generated/piero-della-francesca.webp` |
| 352 | Raoul Dufy | 拉乌尔·杜菲 | 其他风格/混合跨界/待细分 | `/generated/raoul-dufy.webp` |
| 353 | Tarsila do Amaral | 塔西拉·多·阿马拉尔 | 其他风格/混合跨界/待细分 | `/generated/tarsila-do-amaral.webp` |
| 354 | Thomas Nast | 托马斯·纳斯特 | 其他风格/混合跨界/待细分 | `/generated/thomas-nast.webp` |
| 355 | Nick Knight | 尼克·奈特 | 其他风格/混合跨界/待细分 | `/generated/nick-knight.webp` |
| 356 | Paolo Roversi | 保罗·罗威西 | 其他风格/混合跨界/待细分 | `/generated/paolo-roversi.webp` |
| 357 | Philip Johnson | 菲利普·约翰逊 | 其他风格/混合跨界/待细分 | `/generated/philip-johnson.webp` |
| 358 | Félix Vallotton | 费利克斯·瓦洛顿 | 其他风格/混合跨界/待细分 | `/generated/felix-vallotton.webp` |
| 359 | Bill Mantlo | 比尔·曼特罗 | 其他风格/混合跨界/待细分 | `/generated/bill-mantlo.webp` |
| 360 | Enoch Bolles | 伊诺克·博尔斯 | 其他风格/混合跨界/待细分 | `/generated/enoch-bolles.webp` |
| 361 | Erich Heckel | 埃里希·赫克尔 | 其他风格/混合跨界/待细分 | `/generated/erich-heckel.webp` |
| 362 | Gustave Courbet | 古斯塔夫·库尔贝 | 其他风格/混合跨界/待细分 | `/generated/gustave-courbet.webp` |
| 363 | Harriet Backer | 哈丽特·巴克 | 其他风格/混合跨界/待细分 | `/generated/harriet-backer.webp` |
| 364 | Ivan Albright | 艾凡·阿尔布莱特 | 其他风格/混合跨界/待细分 | `/generated/ivan-albright.webp` |
| 365 | Jean Fouquet | 让·富凯 | 其他风格/混合跨界/待细分 | `/generated/jean-fouquet.webp` |
| 366 | Joachim Beuckelaer | 约阿希姆·布克拉尔 | 其他风格/混合跨界/待细分 | `/generated/joachim-beuckelaer.webp` |
| 367 | Leonor Fini | 莱昂诺尔·菲尼 | 其他风格/混合跨界/待细分 | `/generated/leonor-fini.webp` |
| 368 | Leonora Carrington | 莱奥诺拉·卡林顿 | 其他风格/混合跨界/待细分 | `/generated/leonora-carrington.webp` |
| 369 | Martin Johnson Heade | 马丁·约翰逊·海德 | 其他风格/混合跨界/待细分 | `/generated/martin-johnson-heade.webp` |
| 370 | Tamara de Lempicka | 塔玛拉·德·蓝碧嘉 | 其他风格/混合跨界/待细分 | `/generated/tamara-de-lempicka.webp` |
| 371 | Thierry Mugler | 蒂埃里·穆勒 | 其他风格/混合跨界/待细分 | `/generated/thierry-mugler.webp` |
| 372 | Willem van Aelst | 威廉·范·阿尔斯特 | 其他风格/混合跨界/待细分 | `/generated/willem-van-aelst.webp` |
| 373 | Burt Glinn | 伯特·格林 | 其他风格/混合跨界/待细分 | `/generated/burt-glinn.webp` |
| 374 | Ilse Bing | 伊尔塞·宾 | 其他风格/混合跨界/待细分 | `/generated/ilse-bing.webp` |
| 375 | Adolf Loos | 阿道夫·路斯 | 其他风格/混合跨界/待细分 | `/generated/adolf-loos.webp` |
| 376 | Pierre Soulages | 皮埃尔·苏拉热 | 其他风格/混合跨界/待细分 | `/generated/pierre-soulages.webp` |
| 377 | Hans Burgkmair | 汉斯·贝尔格迈尔 | 其他风格/混合跨界/待细分 | `/generated/hans-burgkmair.webp` |
| 378 | Arnold Böcklin | 阿诺德·勃克林 | 其他风格/混合跨界/待细分 | `/generated/arnold-bocklin.webp` |
| 379 | Guercino | 格尔奇诺 | 其他风格/混合跨界/待细分 | `/generated/guercino.webp` |
| 380 | Salomon van Ruysdael | 萨洛蒙·范·雷斯达尔 | 其他风格/混合跨界/待细分 | `/generated/salomon-van-ruysdael.webp` |
| 381 | Sofonisba Anguissola | 索福尼斯芭·安圭索拉 | 其他风格/混合跨界/待细分 | `/generated/sofonisba-anguissola.webp` |
| 382 | Thomas Eakins | 托马斯·艾金斯 | 其他风格/混合跨界/待细分 | `/generated/thomas-eakins.webp` |
| 383 | William Holman Hunt | 威廉·霍尔曼·亨特 | 其他风格/混合跨界/待细分 | `/generated/william-holman-hunt.webp` |

## Omitted Artists Without Images

These artists remain backed up here, but are excluded from `data/artists.generated.ts` so the deployed site does not show no-image cards.

| # | Artist | 中文名 | 风格分类 | Last observed result |
|---:|---|---|---|---|
| 1 | Marc Simonetti | 马克·西蒙内蒂 | 印象派与后印象派 | HiAPI 400 / content policy |
| 2 | Tadao Ando | 安藤忠雄 | 建筑设计与流动空间 | HiAPI 400 / content policy |
| 3 | Lucy Grossmith | 露西·格罗斯史密斯 | 当代插画与数字绘画 | HiAPI 400 / content policy |
| 4 | Loish (Alexandra Dibina) | 洛伊什（亚历山德拉·迪比娜） | 当代插画与数字绘画 | HiAPI 400 / content policy |
| 5 | Pascal Campion | 帕斯卡尔·坎皮恩 | 当代插画与数字绘画 | HiAPI 400 / content policy |
| 6 | Artgerm (Stanley Lau) | Artgerm（刘丕政） | 当代插画与数字绘画 | HiAPI 400 / content policy |
| 7 | Lois van Baarle (Loish) | 洛伊丝·范·巴勒（Loish） | 当代插画与数字绘画 | HiAPI 400 / content policy |
| 8 | Steve McCurry | 史蒂夫·麦凯瑞 | 摄影与电影感叙事 | HiAPI 400 / content policy |
| 9 | Josh Adamski | 乔什·亚当斯基 | 摄影与电影感叙事 | HiAPI 400 / content policy |
| 10 | Hiromu Arakawa | 荒川弘 | 日式漫画与动画大师 | HiAPI 524 timeout |
| 11 | Hiroshi Nagai | 永井博 | 日式漫画与动画大师 | HiAPI 400 / content policy |
| 12 | Toyo Ito | 伊东丰雄 | 日式漫画与动画大师 | HiAPI 400 / content policy |
| 13 | Banksy | 班克西 | 波普艺术与当代街头 | HiAPI 400 / content policy |
| 14 | sparth (Nicolas Bouvier) | Sparth（尼古拉·布维耶） | 科幻、赛博朋克与概念设计 | HiAPI 400 / content policy |
| 15 | Frida Kahlo | 弗里达·卡罗 | 超现实主义 | HiAPI 400 / content policy |
| 16 | Atey Ghailan | 阿泰·盖兰 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 17 | Barry Blitt | 巴里·布利特 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 18 | Gemma Correll | 杰玛·科雷尔 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 19 | Akos Major | 阿科斯·马约尔 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 20 | Goro Fujita | 藤田五郎 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 21 | Alessandro Gottardo | 亚历山德罗·戈塔多 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 22 | Jon Klassen | 乔恩·克拉森 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 23 | Hsiao Ron Cheng | 郑晓嵘 | 其他风格/混合跨界/待细分 | HiAPI 524 timeout |
| 24 | Miho Hirano | 平野实穗 | 其他风格/混合跨界/待细分 | HiAPI 524 timeout |
| 25 | Kawacy | 卡瓦西 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 26 | Nicholas Hely Hutchinson | 尼古拉斯·赫利·哈钦森 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 27 | Brian Kesinger | 布赖恩·凯辛格 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 28 | Alena Aenami | 阿莱娜·阿埃纳米 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 29 | Dan Matutina | 丹·马图蒂纳 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 30 | Angela Barrett | 安吉拉·巴雷特 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 31 | Ellen Jewett | 艾伦·朱厄特 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 32 | Camille Walala | 卡米耶·瓦拉拉 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 33 | Krenz Cushart | 马其良 | 其他风格/混合跨界/待细分 | HiAPI 524 timeout |
| 34 | Victo Ngai | 倪传婧 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 35 | Gary Bunt | 加里·邦特 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 36 | Harriet Lee-Merrion | 哈丽特·李-梅里恩 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 37 | Rebecca Guay | 丽贝卡·盖伊 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 38 | Yayoi Kusama | 草间弥生 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 39 | Zhelong Xu | 徐喆龙 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 40 | Afarin Sajedi | 阿法琳·萨杰迪 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 41 | Alyssa Monks | 艾丽莎·蒙克斯 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 42 | Anish Kapoor | 安尼施·卡普尔 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 43 | Antony Gormley | 安东尼·葛姆雷 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 44 | Barry McGee | 巴里·麦吉 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 45 | Bill Henson | 比尔·亨森 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 46 | Brian Froud | 布赖恩·弗劳德 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 47 | Bridget Riley | 布里奇特·赖利 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 48 | Cai Guo-Qiang | 蔡国强 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 49 | Carsten Höller | 卡斯滕·霍勒 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 50 | Cecily Brown | 塞西莉·布朗 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 51 | Chris Ofili | 克里斯·奥菲利 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 52 | Christian Boltanski | 克里斯蒂安·博尔坦斯基 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 53 | Naomi Okubo | 大久保直美 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 54 | Shigeru Ban | 坂茂 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 55 | Makoto Kobayashi | 小林诚 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 56 | Dustin Nguyen | 阮春 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 57 | Tsuguharu Foujita | 藤田嗣治 | 其他风格/混合跨界/待细分 | HiAPI 524 timeout |
| 58 | George Grosz | 乔治·格罗兹 | 其他风格/混合跨界/待细分 | HiAPI 524 timeout |
| 59 | Liu Xiaodong | 刘小东 | 其他风格/混合跨界/待细分 | HiAPI 524 timeout |
| 60 | Takato Yamamoto | 山本タカト | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 61 | Yue Minjun | 岳敏君 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 62 | Mike Mignola | 麦克·米格诺拉 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 63 | Xu Bing | 徐冰 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 64 | Yoji Shinkawa | 新川洋司 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 65 | Katsuya Terada | 寺田克也 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 66 | Steve Ditko | 史蒂夫·迪特科 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 67 | Bernard Tschumi | 伯纳德·屈米 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 68 | Quint Buchholz | 昆特·布霍茨 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 69 | Do Ho Suh | 徐道获 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 70 | Frank Stella | 弗兰克·斯特拉 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 71 | Marc Quinn | 马克·奎恩 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 72 | Richard Long | 理查德·朗 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 73 | Stephan Martiniere | 斯蒂芬·马蒂尼耶 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 74 | Alejandro Aravena | 亚历杭德罗·阿拉维纳 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 75 | Étienne Maurice Falconet | 艾蒂安·毛瑞斯·法尔科内 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 76 | John James Audubon | 约翰·詹姆斯·奥杜邦 | 其他风格/混合跨界/待细分 | HiAPI 524 timeout |
| 77 | Luis Royo | 路易斯·罗约 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 78 | Mark Ryden | 马克·莱登 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 79 | Gerhard Richter | 格哈德·里希特 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 80 | Stefan Sagmeister | 施德明 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 81 | Tatsuo Miyajima | 宫岛达男 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 82 | Zhang Xiaogang | 张晓刚 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 83 | Hendrick Goltzius | 亨德里克·戈尔齐乌斯 | 其他风格/混合跨界/待细分 | HiAPI 524 timeout |
| 84 | Jasper Johns | 贾斯珀·琼斯 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 85 | Masaaki Sasamoto | 笹本正明 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 86 | Paula Rego | 宝拉·雷戈 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 87 | Peter Eisenman | 彼得·艾森曼 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 88 | Michael Graves | 迈克尔·格里夫斯 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 89 | Lauren Faust | 劳伦·浮士德 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 90 | Ted Nasmith | 泰德·纳史密斯 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 91 | Thomas Kinkade | 托马斯·金凯德 | 其他风格/混合跨界/待细分 | HiAPI 524 timeout |
| 92 | Wolfgang Weingart | 沃尔夫冈·魏因加特 | 其他风格/混合跨界/待细分 | HiAPI 524 timeout |
| 93 | Yiannis Moralis | 亚尼斯·莫拉利斯 | 其他风格/混合跨界/待细分 | HiAPI 524 timeout |
| 94 | Nan Goldin | 南·戈尔丁 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 95 | Joseph Zbukvic | 约瑟夫·祖布科维奇 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 96 | Anselm Kiefer | 安塞尔姆·基弗 | 其他风格/混合跨界/待细分 | HiAPI 524 timeout |
| 97 | Charles Burns | 查尔斯·伯恩斯 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 98 | Gustave Moreau | 居斯塔夫·莫罗 | 其他风格/混合跨界/待细分 | HiAPI 524 timeout |
| 99 | Larry Elmore | 拉利·艾尔摩 | 其他风格/混合跨界/待细分 | HiAPI 524 timeout |
| 100 | Margaret Keane | 玛格丽特·基恩 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 101 | Michael Bierut | 迈克尔·布雷特 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 102 | Peter Max | 彼得·马克斯 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 103 | Ray Caesar | 雷·凯撒 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 104 | Vladimir Kush | 弗拉基米尔·库什 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 105 | Yves Tanguy | 伊夫·唐吉 | 其他风格/混合跨界/待细分 | HiAPI 524 timeout |
| 106 | Anton Corbijn | 安东·寇班 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 107 | Frank Auerbach | 弗兰克·奥尔巴赫 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 108 | Nam June Paik | 白南准 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 109 | Odd Nerdrum | 奥德·纳德卢姆 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 110 | Paul Delvaux | 保罗·德尔沃 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 111 | Peter Saville | 彼得·萨维尔 | 其他风格/混合跨界/待细分 | Network / timeout |
| 112 | Peter Doig | 彼得·多伊格 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 113 | Bill Sienkiewicz | 比尔·显克维奇 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 114 | Jim Starlin | 吉姆·斯特林 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 115 | Olafur Eliasson | 奥拉维尔·埃利亚松 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 116 | Francis Bacon | 弗朗西斯·培根 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
| 117 | Dave McKean | 戴夫·麦基恩 | 其他风格/混合跨界/待细分 | HiAPI 400 / content policy |
