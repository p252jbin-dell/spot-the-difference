/* 卡通造型主題：10 個原創場景，每個場景內含 24 個不重疊的差異槽位 */
(function () {
  "use strict";
  const { registerScene, slot, draw: D } = window.STD;
  const st = D.st;

  /* 1. 太空探險・小小宇航員 */
  registerScene({
    id: "toon-space",
    cat: "toon",
    name: "太空探險・小小宇航員",
    sub: "火箭、星球與外星兔",
    trivia: "在沒有重力的太空站裡，水珠會漂浮在空中變成圓圓的小球，宇航員睡覺還要綁好睡袋呢。",
    chat: "如果有機會搭火箭去外太空旅遊，您最想去哪一顆星球看看？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="380" fill="${ctx.bg("#273252")}"/>
        <path d="M0,308 Q180,264 380,308 T600,294 L600,380 L0,380 Z" fill="${ctx.bg("#b5b8c7")}"/>
        <ellipse cx="142" cy="342" rx="28" ry="10" fill="${ctx.bg("#9498ab")}"/>
        <ellipse cx="468" cy="348" rx="34" ry="12" fill="${ctx.bg("#9498ab")}"/>
        <!-- Rocket body -->
        <path d="M268,242 L268,148 C268,108 300,72 300,72 C300,72 332,108 332,148 L332,242 Z" fill="${ctx.c("#fffdf8", "white")}" ${st(ctx, 1.1)}/>
        <path d="M282,96 C290,82 300,72 300,72 C300,72 310,82 318,96 Z" fill="${ctx.c("#df4f4b", "hatch")}" ${st(ctx, 0.85)}/>
        <polygon points="268,202 238,248 268,242" fill="${ctx.c("#df4f4b", "hatch")}" ${st(ctx, 0.9)}/>
        <polygon points="332,202 362,248 332,242" fill="${ctx.c("#df4f4b", "hatch")}" ${st(ctx, 0.9)}/>
      `;
    },
    slots: [
      slot("rw", "火箭窗戶圖案不同", 300, 152, 24, "shape", "easy", (v, c) => `<circle cx="300" cy="152" r="18" fill="${c.c("#7ca9d8", "light")}" ${st(c, 0.95)}/>` + (v === 0 ? `<circle cx="294" cy="148" r="5" fill="#fff" opacity="0.7"/>` : D.star(300, 152, 9, c.c("#f7d05b", "hatch"), c))),
      slot("rf", "火箭尾焰變大/變小", 300, 266, 26, "size", "easy", (v, c) => {
        const h = v === 0 ? 38 : 20;
        return `<polygon points="282,242 318,242 300,${242 + h}" fill="${c.c("#f29d38", "hatch")}" ${st(c, 0.85)}/>`;
      }),
      slot("r2w", "火箭下窗不見了", 300, 204, 18, "missing", "medium", (v, c) => v === 0 ? `<circle cx="300" cy="204" r="11" fill="${c.c("#f7d05b", "white")}" ${st(c, 0.8)}/>` : ""),
      slot("pl1", "左上土星光環方向不同", 112, 96, 38, "flip", "easy", (v, c) => `<g transform="translate(112,96) rotate(${v === 0 ? -18 : 18})"><ellipse cx="0" cy="0" rx="44" ry="11" fill="none" stroke="${c.c("#f7d05b", "white")}" stroke-width="5"/><circle cx="0" cy="0" r="24" fill="${c.c("#f2a65a", "hatch")}" ${st(c, 0.9)}/><path d="M-44,0 A44,11 0 0 0 44,0" fill="none" stroke="${c.c("#f7d05b", "white")}" stroke-width="5"/></g>`),
      slot("pl2", "右上星球換顏色", 494, 96, 32, "color", "easy", (v, c) => `<circle cx="494" cy="96" r="26" fill="${v === 0 ? c.c("#7ca9d8", "white") : c.c("#ef7d88", "hatch")}" ${st(c, 0.95)}/>`),
      slot("ufo", "中右飛碟出現/消失", 442, 198, 28, "missing", "easy", (v, c) => v === 0 ? `<path d="M424,196 C424,174 460,174 460,196 Z" fill="${c.c("#a4e2f2", "white")}" ${st(c, 0.8)}/><ellipse cx="442" cy="198" rx="30" ry="10" fill="${c.c("#9c7ec4", "hatch")}" ${st(c, 0.85)}/>` : ""),
      slot("moon", "中左彎月變圓月", 198, 138, 24, "shape", "medium", (v, c) => v === 0 ? D.crescent(198, 138, 20, c.c("#fbe38e", "white"), c) : `<circle cx="198" cy="138" r="18" fill="${c.c("#fbe38e", "hatch")}" ${st(c, 0.9)}/>`),
      slot("st1", "左上星星少一顆", 54, 48, 20, "count", "medium", (v, c) => D.star(46, 44, 9, c.c("#fbe38e", "white"), c) + (v === 0 ? D.star(66, 62, 6, c.c("#fbe38e", "hatch"), c) : "")),
      slot("st2", "中上星星變閃亮星", 242, 48, 20, "shape", "medium", (v, c) => v === 0 ? D.star(242, 48, 11, c.c("#fbe38e", "white"), c) : D.sparkle(242, 48, 12, c.c("#fbe38e", "hatch"), c)),
      slot("st3", "右上多一顆粉紅星", 386, 52, 20, "extra", "medium", (v, c) => v === 1 ? D.star(386, 52, 11, c.c("#ef7d88", "hatch"), c) : ""),
      slot("st4", "右中星星變大/變小", 548, 178, 20, "size", "hard", (v, c) => D.star(548, 178, v === 0 ? 13 : 7, c.c("#fbe38e", "white"), c)),
      slot("st5", "左中多一顆閃亮點", 64, 198, 20, "extra", "hard", (v, c) => v === 1 ? D.sparkle(64, 198, 12, c.c("#fbe38e", "hatch"), c) : ""),
      slot("bn", "月球左邊小兔宇航員", 156, 286, 28, "missing", "easy", (v, c) => v === 0 ? D.bunny(156, 290, 22, c.c("#fffdf6", "white"), c) + `<circle cx="156" cy="278" r="19" fill="none" ${st(c, 0.7)}/>` : ""),
      slot("cat", "月球右邊小貓換顏色", 436, 286, 28, "color", "easy", (v, c) => D.cat(436, 290, 22, v === 0 ? c.c("#f2b67d", "white") : c.c("#7ca9d8", "hatch"), c)),
      slot("flg", "右邊小旗幟方向不同", 516, 272, 26, "flip", "easy", (v, c) => `<line x1="516" y1="306" x2="516" y2="246" ${st(c, 1.0)}/><polygon points="516,246 ${v === 0 ? 550 : 482},258 516,270" fill="${c.c("#ef7d88", "hatch")}" ${st(c, 0.8)}/>`),
      slot("ht", "左中多一顆愛心", 156, 214, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(156, 214, 10, c.c("#ef7d88", "hatch"), c) : ""),
      slot("bln", "左邊太空多一顆氣球", 224, 212, 22, "extra", "medium", (v, c) => v === 1 ? D.balloon(224, 206, 14, c.c("#77b887", "hatch"), c, 28) : ""),
      slot("cl", "右下月球多一隻小熊", 336, 336, 24, "extra", "easy", (v, c) => v === 1 ? D.bear(336, 338, 18, c.c("#c79362", "mid"), c) : ""),
      slot("rk", "左前隕石數量不同", 74, 336, 22, "count", "medium", (v, c) => `<circle cx="64" cy="336" r="10" fill="${c.c("#8a8f9e", "mid")}" ${st(c, 0.8)}/>` + (v === 1 ? `<circle cx="88" cy="342" r="8" fill="${c.c("#8a8f9e", "hatch")}" ${st(c, 0.8)}/>` : "")),
      slot("fl", "月球表面多一朵小花", 242, 344, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(242, 344, 10, c.c("#f28fa2", "hatch"), c.c("#f7d05b", "dark"), c) : ""),
      slot("mu", "飛碟旁多音符", 386, 168, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(386, 168, 12, c.c("#fbe38e", "white"), c) : ""),
      slot("spR", "右下角多一顆星星", 554, 338, 18, "extra", "hard", (v, c) => v === 1 ? D.star(554, 338, 10, c.c("#fbe38e", "hatch"), c) : ""),
      slot("gft", "太空箱子不見了", 216, 304, 22, "missing", "medium", (v, c) => v === 0 ? D.gift(216, 306, 28, 22, c.c("#f7d05b", "hatch"), c.c("#df4f4b", "dark"), c, true) : ""),
      slot("spT", "火箭頂上方閃亮星", 300, 40, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(300, 40, 11, c.c("#fbe38e", "white"), c) : "")
    ]
  });

  /* 2. 森林露營・動物好朋友 */
  registerScene({
    id: "toon-camp",
    cat: "toon",
    name: "森林露營・動物好朋友",
    sub: "帳篷、營火與小熊",
    trivia: "晚上在郊外露營時遠離城市燈光，更容易看見滿天繁星與可愛的螢火蟲喔。",
    chat: "您有露營過嗎？覺得坐在營火旁邊最想聊什麼或吃什麼點心？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="222" fill="${ctx.bg("#3d4d73")}"/>
        <path d="M0,222 Q160,174 340,214 T600,198 L600,380 L0,380 Z" fill="${ctx.bg("#7ca86e")}"/>
        <!-- Tent -->
        <polygon points="104,284 198,176 292,284" fill="${ctx.c("#ef7d88", "hatch-soft")}" ${st(ctx, 1.1)}/>
        <polygon points="172,284 198,216 224,284" fill="${ctx.c("#4a423d", "dark")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("moon", "滿月變成彎月", 488, 62, 32, "shape", "easy", (v, c) => v === 0 ? `<circle cx="488" cy="62" r="24" fill="${c.c("#fbe38e", "white")}" ${st(c)}/>` : D.crescent(488, 62, 24, c.c("#fbe38e", "hatch"), c)),
      slot("cl1", "左天空雲朵不見了", 136, 62, 26, "missing", "easy", (v, c) => v === 0 ? D.cloud(136, 62, 16, c.c("#dbe4f0", "white"), c) : ""),
      slot("st1", "中左星星少一顆", 268, 56, 24, "count", "medium", (v, c) => D.star(256, 52, 9, c.c("#fbe38e", "white"), c) + (v === 0 ? D.star(282, 66, 7, c.c("#fbe38e", "hatch"), c) : "")),
      slot("st2", "中右星星變閃亮星", 368, 62, 20, "shape", "medium", (v, c) => v === 0 ? D.star(368, 62, 11, c.c("#fbe38e", "white"), c) : D.sparkle(368, 62, 12, c.c("#fbe38e", "hatch"), c)),
      slot("tr1", "左邊松樹數量不同", 54, 212, 32, "missing", "easy", (v, c) => v === 0 ? D.pine(54, 224, 30, c.c("#4f8760", "light"), c.c("#694c38", "dark"), c) : ""),
      slot("tr2", "右邊松樹變圓樹", 538, 212, 32, "shape", "easy", (v, c) => v === 0 ? D.pine(538, 224, 30, c.c("#4f8760", "light"), c.c("#694c38", "dark"), c) : D.tree(538, 218, 28, c.c("#64a668", "hatch"), c.c("#694c38", "dark"), c)),
      slot("tFlg", "帳篷頂旗幟方向反了", 198, 152, 22, "flip", "easy", (v, c) => `<line x1="198" y1="176" x2="198" y2="140" ${st(c, 0.9)}/><polygon points="198,140 ${v === 0 ? 226 : 170},148 198,156" fill="${c.c("#f7d05b", "hatch")}" ${st(c, 0.75)}/>`),
      slot("bnt", "上方彩旗顏色不同", 326, 126, 30, "missing", "medium", (v, c) => v === 0 ? D.bunting(212, 134, 412, 118, 5, [c.c("#ef7d88", "hatch"), c.c("#f7d05b", "white"), c.c("#7ca9d8", "mid")], c) : ""),
      slot("fire", "營火火焰大/小不同", 374, 276, 30, "size", "easy", (v, c) => {
        const s = v === 0 ? 1 : 0.62;
        return `<rect x="348" y="294" width="52" height="10" rx="3" fill="${c.c("#8c6239", "dark")}" ${st(c, 0.8)}/><g transform="translate(374,294) scale(${s})"><path d="M-20,0 C-24,-24 -8,-36 0,-48 C8,-32 24,-24 20,0 Z" fill="${c.c("#f29d38", "hatch")}" ${st(c, 0.8)}/><path d="M-10,0 C-12,-14 -4,-20 0,-26 C4,-18 12,-14 10,0 Z" fill="${c.c("#fae187", "white")}"/></g>`;
      }),
      slot("bear", "左邊小熊出現/消失", 308, 286, 28, "missing", "easy", (v, c) => v === 0 ? D.bear(308, 290, 22, c.c("#c79362", "mid"), c) : ""),
      slot("bun", "右邊小兔換成貓咪", 448, 286, 28, "shape", "easy", (v, c) => v === 0 ? D.bunny(448, 290, 22, c.c("#fffdf6", "white"), c) : D.cat(448, 290, 22, c.c("#f2b67d", "hatch"), c)),
      slot("msh1", "左下蘑菇不見了", 76, 326, 24, "missing", "easy", (v, c) => v === 0 ? D.mushroom(76, 326, 17, c.c("#d8564f", "hatch"), c, 3) : ""),
      slot("msh2", "右下多一朵蘑菇", 522, 336, 24, "extra", "medium", (v, c) => v === 1 ? D.mushroom(522, 336, 16, c.c("#d8564f", "hatch"), c, 2) : ""),
      slot("mug", "帳篷前多一個馬克杯", 198, 326, 20, "extra", "medium", (v, c) => v === 1 ? D.mug(198, 326, 12, c.c("#7ca9d8", "hatch"), c, true) : ""),
      slot("fl1", "左下草地花朵變色", 136, 344, 20, "color", "medium", (v, c) => D.flower(136, 344, 11, v === 0 ? c.c("#f7d05b", "white") : c.c("#ef7d88", "hatch"), c.c("#df4f4b", "dark"), c)),
      slot("fl2", "營火前多一朵鬱金香", 374, 344, 22, "extra", "hard", (v, c) => v === 1 ? D.tulip(374, 340, 15, c.c("#f28fa2", "hatch"), c) : ""),
      slot("ln", "帳篷左掛燈籠不見", 122, 232, 20, "missing", "medium", (v, c) => v === 0 ? D.lantern(122, 232, 12, c.c("#f7d05b", "white"), c, false) : ""),
      slot("owl", "右邊樹頂多一隻貓頭鷹", 538, 134, 20, "extra", "medium", (v, c) => v === 1 ? D.bird(538, 134, 11, c.c("#c79362", "mid"), c, -1) : ""),
      slot("ht", "小熊頭上多愛心", 308, 226, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(308, 226, 9, c.c("#ef7d88", "hatch"), c) : ""),
      slot("mu", "小兔頭上多音符", 448, 226, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(448, 226, 12, c.c("#fbe38e", "white"), c) : ""),
      slot("sp", "營火左邊螢火蟲", 282, 242, 16, "extra", "hard", (v, c) => v === 1 ? D.sparkle(282, 242, 10, c.c("#fbe38e", "white"), c) : ""),
      slot("bf", "左空多一隻蝴蝶", 56, 134, 18, "extra", "hard", (v, c) => v === 1 ? D.butterfly(56, 134, 11, c.c("#f28fa2", "hatch"), c) : ""),
      slot("gft", "左下角多野餐籃", 268, 344, 22, "extra", "medium", (v, c) => v === 1 ? D.gift(268, 344, 28, 22, c.c("#d99c52", "hatch"), c.c("#fff", "white"), c, true) : ""),
      slot("st3", "右空多一顆星星", 562, 108, 18, "extra", "hard", (v, c) => v === 1 ? D.star(562, 108, 9, c.c("#fbe38e", "hatch"), c) : "")
    ]
  });

  /* 3. 甜點王國・魔法廚房 */
  registerScene({
    id: "toon-candy",
    cat: "toon",
    name: "甜點王國・魔法廚房",
    sub: "甜甜圈、冰淇淋與糖果",
    trivia: "色彩繽紛的甜點世界，在許多卡通與童話繪本裡都象徵快樂、驚喜與滿滿的想像力。",
    chat: "如果有一個用甜點蓋成的房子，您最希望屋頂是什麼口味？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="236" fill="${ctx.bg("#fdecf2")}"/>
        <path d="M0,236 Q160,196 340,230 T600,218 L600,380 L0,380 Z" fill="${ctx.bg("#f6d2dc")}"/>
        <!-- Cupcake house -->
        <polygon points="222,276 378,276 356,336 244,336" fill="${ctx.c("#e6c07b", "mid")}" ${st(ctx)}/>
        <path d="M204,276 C192,202 268,162 300,174 C340,162 408,202 396,276 Z" fill="${ctx.c("#fffdf8", "white")}" ${st(ctx, 1.1)}/>
        <rect x="282" y="286" width="36" height="50" rx="16" fill="${ctx.c("#c8724b", "hatch-soft")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("chr", "屋頂大櫻桃顏色不同", 300, 148, 26, "color", "easy", (v, c) => `<circle cx="300" cy="152" r="20" fill="${v === 0 ? c.c("#df4f4b", "white") : c.c("#7ca9d8", "hatch")}" ${st(c, 0.95)}/>`),
      slot("cl1", "左邊棉花糖雲不見了", 104, 62, 28, "missing", "easy", (v, c) => v === 0 ? D.cloud(104, 62, 18, c.c("#fff", "white"), c) : ""),
      slot("cl2", "右邊多一朵雲", 494, 62, 28, "extra", "easy", (v, c) => v === 1 ? D.cloud(494, 62, 18, c.c("#f7d6e0", "hatch"), c) : ""),
      slot("sun", "中間上方太陽/月亮不同", 300, 56, 26, "shape", "easy", (v, c) => v === 0 ? D.sun(300, 56, 16, c.c("#f7d05b", "white"), c, 7) : D.crescent(300, 56, 16, c.c("#f7d05b", "hatch"), c)),
      slot("lpL", "左邊棒棒糖顏色不同", 92, 224, 30, "color", "easy", (v, c) => `<line x1="92" y1="224" x2="92" y2="298" ${st(c, 1.1)}/><circle cx="92" cy="212" r="24" fill="${v === 0 ? c.c("#ef7d88", "white") : c.c("#77b887", "hatch")}" ${st(c, 0.9)}/>`),
      slot("lpR", "右邊棒棒糖不見了", 508, 224, 30, "missing", "easy", (v, c) => v === 0 ? `<line x1="508" y1="224" x2="508" y2="298" ${st(c, 1.1)}/><circle cx="508" cy="212" r="24" fill="${c.c("#7ca9d8", "hatch")}" ${st(c, 0.9)}/>` : ""),
      slot("sp1", "屋頂左邊糖粒少一顆", 248, 232, 20, "count", "medium", (v, c) => `<circle cx="240" cy="232" r="5" fill="${c.c("#f7d05b", "dark")}"/>` + (v === 0 ? `<circle cx="258" cy="222" r="5" fill="${c.c("#7ca9d8", "white")}" ${st(c, 0.5)}/>` : "")),
      slot("sp2", "屋頂右邊多一顆愛心糖", 352, 232, 20, "extra", "medium", (v, c) => v === 1 ? D.heart(352, 232, 9, c.c("#ef7d88", "hatch"), c) : ""),
      slot("ht1", "屋頂中間愛心變星星", 300, 224, 20, "shape", "medium", (v, c) => v === 0 ? D.heart(300, 224, 11, c.c("#ef7d88", "hatch"), c) : D.star(300, 224, 11, c.c("#f7d05b", "white"), c)),
      slot("dnt", "左下甜甜圈換位置/消失", 162, 326, 26, "missing", "easy", (v, c) => v === 0 ? `<circle cx="162" cy="326" r="20" fill="${c.c("#f29cb4", "hatch")}" ${st(c, 0.9)}/><circle cx="162" cy="326" r="7" fill="${c.bg("#f6d2dc")}" ${st(c, 0.7)}/>` : ""),
      slot("ccR", "右下杯子蛋糕櫻桃不見", 436, 326, 26, "missing", "medium", (v, c) => D.cupcake(436, 326, 22, c.c("#7ca9d8", "white"), c.c("#c89362", "mid"), c, v === 0)),
      slot("cat", "門前左邊多一隻貓咪", 232, 344, 22, "extra", "easy", (v, c) => v === 1 ? D.cat(232, 344, 16, c.c("#f2b67d", "light"), c) : ""),
      slot("bn", "門前右邊多一隻小兔", 368, 344, 22, "extra", "easy", (v, c) => v === 1 ? D.bunny(368, 344, 16, c.c("#fffdf6", "white"), c) : ""),
      slot("blL", "左上愛心氣球不見了", 184, 128, 24, "missing", "easy", (v, c) => v === 0 ? D.balloon(184, 122, 16, c.c("#ef7d88", "hatch"), c, 40) : ""),
      slot("blR", "右上多一顆黃氣球", 418, 128, 24, "extra", "easy", (v, c) => v === 1 ? D.balloon(418, 122, 16, c.c("#f7d05b", "white"), c, 40) : ""),
      slot("bf1", "左棒棒糖旁蝴蝶", 142, 198, 20, "extra", "medium", (v, c) => v === 1 ? D.butterfly(142, 198, 12, c.c("#f7d05b", "hatch"), c) : ""),
      slot("bf2", "右棒棒糖旁蝴蝶方向", 458, 198, 20, "flip", "hard", (v, c) => D.bird(458, 198, 11, c.c("#7ca9d8", "mid"), c, v === 0 ? -1 : 1)),
      slot("msh", "左下角多一朵糖果菇", 62, 336, 22, "extra", "medium", (v, c) => v === 1 ? D.mushroom(62, 336, 15, c.c("#ef7d88", "hatch"), c, 3) : ""),
      slot("gft", "右下角多一個禮盒", 538, 336, 24, "extra", "medium", (v, c) => v === 1 ? D.gift(538, 336, 30, 24, c.c("#f7d05b", "hatch"), c.c("#ef7d88", "dark"), c, true) : ""),
      slot("fl1", "草坡左多一朵小花", 118, 286, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(118, 286, 10, c.c("#fff", "white"), c.c("#f7d05b", "dark"), c) : ""),
      slot("fl2", "草坡右多一朵小花", 472, 286, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(472, 286, 10, c.c("#ef7d88", "hatch"), c.c("#f7d05b", "dark"), c) : ""),
      slot("stL", "左上角多一顆星星", 42, 118, 18, "extra", "hard", (v, c) => v === 1 ? D.star(42, 118, 10, c.c("#f7d05b", "hatch"), c) : ""),
      slot("spR", "右上角多閃亮星", 556, 118, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(556, 118, 11, c.c("#ef7d88", "hatch"), c) : ""),
      slot("mu", "屋門上方多一個音符", 300, 304, 16, "extra", "hard", (v, c) => v === 1 ? D.musicNote(300, 308, 10, c.c("#fbe38e", "white"), c) : "")
    ]
  });

  /* 4. 海底世界・快樂小魚 */
  registerScene({
    id: "toon-ocean",
    cat: "toon",
    name: "海底世界・快樂小魚",
    sub: "珊瑚、泡泡與小章魚",
    trivia: "海洋裡有許多色彩鮮豔的珊瑚礁，它們不只是風景，還是好多小魚與蝦蟹溫暖的家。",
    chat: "如果您是一隻住在海底的小魚，最想去哪裡探險？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="316" fill="${ctx.bg("#9cd1e8")}"/>
        <path d="M0,316 Q160,282 340,316 T600,304 L600,380 L0,380 Z" fill="${ctx.bg("#f4dfb3")}"/>
        <!-- Light rays -->
        <polygon points="120,0 180,0 120,180 60,180" fill="#fff" opacity="0.14"/>
        <polygon points="360,0 440,0 380,200 300,200" fill="#fff" opacity="0.14"/>
      `;
    },
    slots: [
      slot("f1", "左上小魚方向反了", 118, 96, 26, "flip", "easy", (v, c) => D.fish(118, 96, 20, c.c("#f29d38", "hatch"), c, v === 0 ? 1 : -1)),
      slot("f2", "中上小魚換顏色", 282, 78, 26, "color", "easy", (v, c) => D.fish(282, 78, 18, v === 0 ? c.c("#ef7d88", "white") : c.c("#f7d05b", "hatch"), c, -1)),
      slot("f3", "右上小魚不見了", 472, 92, 26, "missing", "easy", (v, c) => v === 0 ? D.fish(472, 92, 20, c.c("#77b887", "hatch"), c, -1) : ""),
      slot("f4", "中左藍魚變大/變小", 156, 204, 28, "size", "easy", (v, c) => D.fish(156, 204, v === 0 ? 22 : 14, c.c("#4a82c4", "white"), c, 1)),
      slot("f5", "中右多一隻粉紅魚", 436, 198, 24, "extra", "easy", (v, c) => v === 1 ? D.fish(436, 198, 18, c.c("#f28fa2", "hatch"), c, -1) : ""),
      slot("oct", "中間小章魚換表情", 300, 198, 34, "expression", "easy", (v, c) => `<circle cx="300" cy="188" r="24" fill="${c.c("#ef7d88", "light")}" ${st(c, 0.95)}/><path d="M276,204 Q282,226 290,206 Q298,226 304,206 Q312,226 324,204" fill="${c.c("#ef7d88", "light")}" ${st(c, 0.85)}/><circle cx="292" cy="184" r="2.8" fill="${c.ink}"/><circle cx="308" cy="184" r="2.8" fill="${c.ink}"/>` + D.smile(300, 192, 6, v === 0 ? "happy" : "o", c)),
      slot("b1", "左上泡泡數量不同", 206, 54, 22, "count", "medium", (v, c) => `<circle cx="200" cy="58" r="7" fill="none" ${st(c, 0.75)}/>` + (v === 0 ? `<circle cx="216" cy="44" r="5" fill="none" ${st(c, 0.75)}/>` : "")),
      slot("b2", "中右泡泡多一顆", 374, 122, 22, "extra", "medium", (v, c) => `<circle cx="366" cy="126" r="8" fill="none" ${st(c, 0.75)}/>` + (v === 1 ? `<circle cx="384" cy="112" r="6" fill="#fff" ${st(c, 0.75)}/>` : "")),
      slot("b3", "左下泡泡不見了", 76, 174, 20, "missing", "hard", (v, c) => v === 0 ? `<circle cx="76" cy="174" r="10" fill="#fff" opacity="0.5" ${st(c, 0.8)}/>` : ""),
      slot("sw1", "左海草葉數不同", 76, 294, 30, "count", "medium", (v, c) => `<path d="M68,318 Q58,284 70,256" fill="none" stroke="${c.c("#3e8a5c", "dark")}" stroke-width="5" stroke-linecap="round"/>` + (v === 0 ? `<path d="M84,318 Q94,288 82,264" fill="none" stroke="${c.c("#3e8a5c", "dark")}" stroke-width="5" stroke-linecap="round"/>` : "")),
      slot("sw2", "右海草換成珊瑚", 538, 286, 30, "shape", "easy", (v, c) => v === 0 ? `<path d="M538,314 Q528,282 540,252" fill="none" stroke="${c.c("#3e8a5c", "dark")}" stroke-width="6" stroke-linecap="round"/>` : D.flower(538, 292, 16, c.c("#ef7d88", "hatch"), c.c("#f7d05b", "white"), c)),
      slot("sf1", "左下海星變顏色", 142, 342, 22, "color", "easy", (v, c) => D.star(142, 342, 15, v === 0 ? c.c("#f29d38", "white") : c.c("#9c7ec4", "hatch"), c)),
      slot("sf2", "右下海星不見了", 464, 342, 22, "missing", "easy", (v, c) => v === 0 ? D.star(464, 342, 15, c.c("#ef7d88", "hatch"), c) : ""),
      slot("sh1", "沙地中間大貝殼開/合", 300, 326, 28, "shape", "medium", (v, c) => `<path d="M276,336 C276,304 324,304 324,336 Z" fill="${c.c("#f2c6c2", "light")}" ${st(c, 0.9)}/>` + (v === 0 ? `<circle cx="300" cy="324" r="6" fill="#fff" ${st(c, 0.7)}/>` : "")),
      slot("crb", "左下角多一隻小螃蟹", 224, 348, 22, "extra", "medium", (v, c) => v === 1 ? `<ellipse cx="224" cy="348" rx="14" ry="9" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.8)}/><circle cx="218" cy="336" r="3" fill="${c.ink}"/><circle cx="230" cy="336" r="3" fill="${c.ink}"/>` : ""),
      slot("tr", "沙地右多一個寶箱", 386, 336, 24, "extra", "easy", (v, c) => v === 1 ? D.gift(386, 336, 32, 24, c.c("#b37f52", "hatch"), c.c("#f7d05b", "white"), c, false) : ""),
      slot("jly", "右中水母不見了", 538, 178, 26, "missing", "medium", (v, c) => v === 0 ? `<path d="M520,178 C520,152 556,152 556,178 Z" fill="${c.c("#9c7ec4", "hatch")}" ${st(c, 0.85)}/><line x1="528" y1="178" x2="528" y2="198" ${st(c, 0.7)}/><line x1="538" y1="178" x2="538" y2="202" ${st(c, 0.7)}/><line x1="548" y1="178" x2="548" y2="198" ${st(c, 0.7)}/>` : ""),
      slot("ht", "章魚頭上多一顆愛心", 300, 146, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(300, 146, 9, c.c("#ef7d88", "hatch"), c) : ""),
      slot("sp1", "水面左上閃亮星", 62, 42, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(62, 42, 11, c.c("#fff", "white"), c) : ""),
      slot("sp2", "水面右上閃亮星", 554, 42, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(554, 42, 11, c.c("#fff", "white"), c) : ""),
      slot("mu", "左魚旁多音符", 198, 152, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(198, 152, 11, c.c("#fbe38e", "white"), c) : ""),
      slot("st", "左下角多一顆亮星", 42, 348, 16, "extra", "hard", (v, c) => v === 1 ? D.star(42, 348, 9, c.c("#f7d05b", "hatch"), c) : ""),
      slot("f6", "左邊小魚下多一隻迷你魚", 156, 266, 20, "extra", "hard", (v, c) => v === 1 ? D.fish(156, 266, 11, c.c("#f7d05b", "hatch"), c, 1) : ""),
      slot("f7", "右邊小魚下多一隻迷你魚", 436, 268, 20, "extra", "hard", (v, c) => v === 1 ? D.fish(436, 268, 11, c.c("#4a82c4", "white"), c, -1) : "")
    ]
  });

  /* 5. 恐龍樂園・火山探險 */
  registerScene({
    id: "toon-dino",
    cat: "toon",
    name: "恐龍樂園・火山探險",
    sub: "可愛恐龍、火山與恐龍蛋",
    trivia: "恐龍大約生活在兩億年前，雖然很多恐龍體型巨大，但牠們也是從圓圓的恐龍蛋孵出來的喔！",
    chat: "小時候最喜歡哪一種恐龍？如果能養一隻迷你恐龍，您想養什麼？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="222" fill="${ctx.bg("#e8f3e8")}"/>
        <polygon points="184,226 300,92 416,226" fill="${ctx.c("#8d7a6c", "hatch-soft")}" ${st(ctx, 1.1)}/>
        <path d="M272,126 L300,92 L328,126 L312,136 L300,124 L288,136 Z" fill="${ctx.c("#df4f4b", "dark")}" ${st(ctx, 0.8)}/>
        <path d="M0,222 Q160,188 340,222 T600,212 L600,380 L0,380 Z" fill="${ctx.bg("#a8cf8a")}"/>
      `;
    },
    slots: [
      slot("sun", "左上太陽角度不同", 76, 56, 28, "count", "easy", (v, c) => D.sun(76, 56, 18, c.c("#f7d05b", "white"), c, v === 0 ? 8 : 5)),
      slot("smk", "火山口雲煙不見了", 300, 62, 28, "missing", "easy", (v, c) => v === 0 ? D.cloud(300, 62, 18, c.c("#e6e2da", "white"), c) : ""),
      slot("clR", "右天空多一朵雲", 494, 62, 26, "extra", "easy", (v, c) => v === 1 ? D.cloud(494, 62, 16, c.c("#fff", "hatch"), c) : ""),
      slot("bd1", "翼龍/小鳥方向反了", 184, 78, 22, "flip", "medium", (v, c) => D.bird(184, 78, 13, c.c("#ef7d88", "mid"), c, v === 0 ? 1 : -1)),
      slot("trL", "左邊大樹變松樹", 68, 206, 36, "shape", "easy", (v, c) => v === 0 ? D.tree(68, 214, 34, c.c("#589660", "light"), c.c("#8c6239", "dark"), c) : D.pine(68, 226, 32, c.c("#4f8760", "hatch"), c.c("#8c6239", "dark"), c)),
      slot("trR", "右邊大樹少一棵", 538, 204, 34, "missing", "easy", (v, c) => v === 0 ? D.tree(538, 212, 32, c.c("#64a668", "light"), c.c("#8c6239", "dark"), c) : ""),
      slot("dL", "左邊小恐龍換顏色", 184, 286, 36, "color", "easy", (v, c) => `<g transform="translate(184,286)"><ellipse cx="0" cy="12" rx="30" ry="22" fill="${v === 0 ? c.c("#64a668", "white") : c.c("#f2a65a", "hatch")}" ${st(c, 0.95)}/><circle cx="24" cy="-16" r="16" fill="${v === 0 ? c.c("#64a668", "white") : c.c("#f2a65a", "hatch")}" ${st(c, 0.95)}/><circle cx="28" cy="-19" r="2.5" fill="${c.ink}"/></g>`),
      slot("dR", "右邊小恐龍方向反了", 424, 286, 36, "flip", "easy", (v, c) => `<g transform="translate(424,286) scale(${v === 0 ? 1 : -1},1)"><ellipse cx="0" cy="12" rx="28" ry="20" fill="${c.c("#7ca9d8", "light")}" ${st(c, 0.95)}/><circle cx="-22" cy="-14" r="15" fill="${c.c("#7ca9d8", "light")}" ${st(c, 0.95)}/><circle cx="-26" cy="-17" r="2.5" fill="${c.ink}"/></g>`),
      slot("egg", "中間恐龍蛋數量不同", 300, 314, 30, "count", "easy", (v, c) => `<ellipse cx="288" cy="316" rx="14" ry="18" fill="${c.c("#fffdf6", "white")}" ${st(c, 0.85)}/>` + (v === 1 ? `<ellipse cx="316" cy="318" rx="13" ry="17" fill="${c.c("#f7d05b", "hatch")}" ${st(c, 0.85)}/>` : "")),
      slot("msh1", "左下蘑菇不見了", 68, 336, 22, "missing", "easy", (v, c) => v === 0 ? D.mushroom(68, 336, 15, c.c("#d8564f", "hatch"), c, 3) : ""),
      slot("msh2", "右下多一朵蘑菇", 538, 336, 22, "extra", "medium", (v, c) => v === 1 ? D.mushroom(538, 336, 15, c.c("#ef7d88", "hatch"), c, 2) : ""),
      slot("fl1", "左草地花朵變色", 122, 344, 20, "color", "medium", (v, c) => D.flower(122, 344, 11, v === 0 ? c.c("#f7d05b", "white") : c.c("#ef7d88", "hatch"), c.c("#df4f4b", "dark"), c)),
      slot("fl2", "右草地多一朵鬱金香", 472, 340, 22, "extra", "medium", (v, c) => v === 1 ? D.tulip(472, 338, 15, c.c("#f28fa2", "hatch"), c) : ""),
      slot("bf", "左空多一隻蝴蝶", 136, 168, 20, "extra", "medium", (v, c) => v === 1 ? D.butterfly(136, 168, 12, c.c("#f7d05b", "hatch"), c) : ""),
      slot("st1", "右上多一顆星", 424, 92, 18, "extra", "hard", (v, c) => v === 1 ? D.star(424, 92, 10, c.c("#f7d05b", "hatch"), c) : ""),
      slot("ht", "恐龍蛋上多愛心", 300, 272, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(300, 272, 9, c.c("#ef7d88", "hatch"), c) : ""),
      slot("mu", "左恐龍頭上音符", 212, 232, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(212, 232, 12, c.c("#7ca9d8", "dark"), c) : ""),
      slot("sp", "火山右側閃亮星", 368, 162, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(368, 162, 10, c.c("#f7d05b", "hatch"), c) : ""),
      slot("lf", "草地左多一片葉子", 232, 352, 18, "extra", "hard", (v, c) => v === 1 ? D.leaf(232, 356, 12, -28, c.c("#589660", "hatch"), c) : ""),
      slot("bd2", "右樹頂多一隻小鳥", 464, 152, 20, "extra", "medium", (v, c) => v === 1 ? D.bird(464, 152, 11, c.c("#f7d05b", "mid"), c, -1) : ""),
      slot("bln", "右空多一顆氣球", 554, 118, 22, "extra", "easy", (v, c) => v === 1 ? D.balloon(554, 112, 14, c.c("#ef7d88", "hatch"), c, 32) : ""),
      slot("rk", "右前草地多一顆石頭", 362, 352, 18, "extra", "hard", (v, c) => v === 1 ? `<ellipse cx="362" cy="352" rx="14" ry="8" fill="${c.c("#9a9891", "mid")}" ${st(c, 0.8)}/>` : ""),
      slot("fl3", "遠山左邊多小花", 142, 222, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(142, 222, 9, c.c("#f28fa2", "hatch"), c.c("#f7d05b", "dark"), c) : ""),
      slot("fl4", "遠山右邊多小花", 458, 222, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(458, 222, 9, c.c("#f7d05b", "hatch"), c.c("#df4f4b", "dark"), c) : "")
    ]
  });

  /* 6. 機器人工廠・齒輪小屋 */
  registerScene({
    id: "toon-robot",
    cat: "toon",
    name: "機器人工廠・齒輪小屋",
    sub: "可愛機器人、工具與燈泡",
    trivia: "早期的機器人多半只在工廠組裝東西，現在的機器人還能幫忙掃地、端茶與陪長輩聊天喔。",
    chat: "如果有一個萬能小機器人可以幫您做一件事，您最希望它做什麼？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="252" fill="${ctx.bg("#eaf0f6")}"/>
        <rect x="0" y="252" width="600" height="128" fill="${ctx.bg("#c9d1db")}"/>
        <!-- Center Robot -->
        <line x1="300" y1="126" x2="300" y2="96" ${st(ctx, 1.1)}/>
        <rect x="252" y="126" width="96" height="72" rx="12" fill="${ctx.c("#8fb8de", "light")}" ${st(ctx, 1.1)}/>
        <rect x="242" y="202" width="116" height="92" rx="10" fill="${ctx.c("#7ca9d8", "mid")}" ${st(ctx, 1.1)}/>
        <rect x="258" y="294" width="24" height="36" rx="4" fill="${ctx.c("#5a6c82", "dark")}" ${st(ctx)}/>
        <rect x="318" y="294" width="24" height="36" rx="4" fill="${ctx.c("#5a6c82", "dark")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("ant", "機器人天線球變色/變星", 300, 88, 22, "shape", "easy", (v, c) => v === 0 ? `<circle cx="300" cy="88" r="10" fill="${c.c("#df4f4b", "white")}" ${st(c, 0.85)}/>` : D.star(300, 88, 12, c.c("#f7d05b", "hatch"), c)),
      slot("eye", "機器人眼睛表情不同", 300, 158, 28, "expression", "easy", (v, c) => v === 0 ? `<circle cx="280" cy="158" r="8" fill="#fff" ${st(c, 0.75)}/><circle cx="320" cy="158" r="8" fill="#fff" ${st(c, 0.75)}/>` : `<rect x="272" y="154" width="16" height="7" rx="2" fill="${c.c("#f7d05b", "dark")}"/><rect x="312" y="154" width="16" height="7" rx="2" fill="${c.c("#f7d05b", "dark")}"/>`),
      slot("mth", "機器人嘴巴變驚訝", 300, 182, 20, "expression", "medium", (v, c) => D.smile(300, 180, 9, v === 0 ? "happy" : "o", c)),
      slot("btn", "胸口按鈕從 2 顆變 3 顆", 300, 232, 26, "count", "easy", (v, c) => {
        const xs = v === 0 ? [282, 318] : [274, 300, 326];
        return xs.map((x) => `<circle cx="${x}" cy="232" r="8" fill="${c.c("#f7d05b", "white")}" ${st(c, 0.7)}/>`).join("");
      }),
      slot("ht", "肚子螢幕愛心變閃亮星", 300, 266, 22, "shape", "medium", (v, c) => `<rect x="268" y="250" width="64" height="32" rx="4" fill="${c.c("#fff", "white")}" ${st(c, 0.75)}/>` + (v === 0 ? D.heart(300, 266, 10, c.c("#ef7d88", "hatch"), c) : D.star(300, 266, 10, c.c("#f7d05b", "white"), c))),
      slot("armL", "左手舉起來/垂下來", 218, 226, 24, "flip", "easy", (v, c) => `<line x1="242" y1="226" x2="206" y2="${v === 0 ? 188 : 254}" stroke="${c.c("#5a6c82", "dark")}" stroke-width="10" stroke-linecap="round"/>`),
      slot("armR", "右手拿著小花/沒拿", 386, 212, 26, "missing", "easy", (v, c) => `<line x1="358" y1="226" x2="394" y2="202" stroke="${c.c("#5a6c82", "dark")}" stroke-width="10" stroke-linecap="round"/>` + (v === 0 ? D.flower(398, 190, 11, c.c("#ef7d88", "hatch"), c.c("#f7d05b", "dark"), c) : "")),
      slot("g1", "左上大齒輪換顏色", 96, 86, 30, "color", "easy", (v, c) => `<circle cx="96" cy="86" r="24" fill="${v === 0 ? c.c("#f7d05b", "white") : c.c("#ef7d88", "hatch")}" ${st(c, 0.9)}/><circle cx="96" cy="86" r="8" fill="${c.bg("#eaf0f6")}" ${st(c, 0.75)}/>`),
      slot("g2", "右上齒輪不見了", 506, 86, 30, "missing", "easy", (v, c) => v === 0 ? `<circle cx="506" cy="86" r="24" fill="${c.c("#77b887", "hatch")}" ${st(c, 0.9)}/><circle cx="506" cy="86" r="8" fill="${c.bg("#eaf0f6")}" ${st(c, 0.75)}/>` : ""),
      slot("cl", "左牆時鐘時間不一樣", 168, 128, 26, "flip", "medium", (v, c) => D.clock(168, 128, 22, c.c("#e6c07b", "light"), c, v === 0 ? -90 : 30, v === 0 ? 0 : 120)),
      slot("win", "右牆窗戶雲朵不見了", 464, 174, 30, "missing", "easy", (v, c) => `<rect x="424" y="138" width="80" height="68" rx="4" fill="${c.c("#d8eef8", "light")}" ${st(c)}/>` + (v === 0 ? D.cloud(464, 172, 15, c.c("#fff", "white"), c) : "")),
      slot("cat", "左地上小貓醒/睡", 118, 316, 26, "expression", "medium", (v, c) => D.cat(118, 318, 20, c.c("#f2b67d", "light"), c, v === 0 ? "happy" : "sleep")),
      slot("bn", "右地上多一隻小熊", 488, 316, 26, "extra", "easy", (v, c) => v === 1 ? D.bear(488, 318, 20, c.c("#c79362", "mid"), c) : ""),
      slot("gft", "左下箱子蝴蝶結不見", 192, 334, 24, "missing", "medium", (v, c) => D.gift(192, 334, 32, 26, c.c("#ef7d88", "hatch"), c.c("#f7d05b", "white"), c, v === 0)),
      slot("bln", "左上氣球不見了", 54, 168, 22, "missing", "easy", (v, c) => v === 0 ? D.balloon(54, 162, 15, c.c("#7ca9d8", "white"), c, 36) : ""),
      slot("st1", "中上左多星星", 224, 58, 18, "extra", "hard", (v, c) => v === 1 ? D.star(224, 58, 10, c.c("#f7d05b", "hatch"), c) : ""),
      slot("st2", "中上右多閃亮星", 386, 58, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(386, 58, 11, c.c("#f7d05b", "hatch"), c) : ""),
      slot("mu", "左牆上方多音符", 122, 202, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(122, 202, 12, c.c("#7ca9d8", "dark"), c) : ""),
      slot("pl", "右下箱旁多盆栽", 408, 332, 22, "extra", "medium", (v, c) => v === 1 ? D.potPlant(408, 334, 18, c.c("#c8724b", "hatch"), c.c("#64a668", "light"), c, 3) : ""),
      slot("bf", "右空多蝴蝶", 554, 168, 18, "extra", "hard", (v, c) => v === 1 ? D.butterfly(554, 168, 11, c.c("#f28fa2", "hatch"), c) : ""),
      slot("flL", "左下角多一朵花", 46, 344, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(46, 344, 10, c.c("#f7d05b", "hatch"), c.c("#df4f4b", "dark"), c) : ""),
      slot("flR", "右下角多一朵花", 554, 344, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(554, 344, 10, c.c("#ef7d88", "hatch"), c.c("#f7d05b", "dark"), c) : ""),
      slot("bk", "機器人腳前多一本書", 300, 352, 22, "extra", "medium", (v, c) => v === 1 ? D.book(300, 352, 36, 12, c.c("#77b887", "hatch"), c, true) : ""),
      slot("spR", "機器人頭左閃亮星", 232, 134, 16, "extra", "hard", (v, c) => v === 1 ? D.sparkle(232, 134, 10, c.c("#ef7d88", "hatch"), c) : "")
    ]
  });

  /* 7. 雲朵城堡・彩虹飛行 */
  registerScene({
    id: "toon-castle",
    cat: "toon",
    name: "雲朵城堡・彩虹飛行",
    sub: "彩虹、城堡與熱氣球",
    trivia: "天空出現彩虹需要陽光和水氣同時配合，背對太陽的方向最容易看見完整的七彩弧線。",
    chat: "您還記得上一次看見彩虹是在哪裡嗎？心情有沒有一下子變很好？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="380" fill="${ctx.bg("#dceef8")}"/>
        <!-- Rainbow -->
        <path d="M90,260 A210,180 0 0 1 510,260" fill="none" stroke="${ctx.c("#ef7d88", "hatch-soft")}" stroke-width="18"/>
        <path d="M108,260 A192,162 0 0 1 492,260" fill="none" stroke="${ctx.c("#f7d05b", "light")}" stroke-width="18"/>
        <path d="M126,260 A174,144 0 0 1 474,260" fill="none" stroke="${ctx.c("#77b887", "mid")}" stroke-width="18"/>
        <!-- Castle -->
        <rect x="236" y="198" width="128" height="92" fill="${ctx.c("#fffdf8", "white")}" ${st(ctx, 1.05)}/>
        <polygon points="222,198 256,144 290,198" fill="${ctx.c("#9c7ec4", "hatch-soft")}" ${st(ctx)}/>
        <polygon points="310,198 344,144 378,198" fill="${ctx.c("#9c7ec4", "hatch-soft")}" ${st(ctx)}/>
        <rect x="282" y="242" width="36" height="48" rx="16" fill="${ctx.c("#f2a6b3", "mid")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("flL", "左塔旗幟方向反了", 256, 124, 22, "flip", "easy", (v, c) => `<line x1="256" y1="144" x2="256" y2="112" ${st(c, 0.9)}/><polygon points="256,112 ${v === 0 ? 284 : 228},120 256,128" fill="${c.c("#ef7d88", "hatch")}" ${st(c, 0.7)}/>`),
      slot("flR", "右塔旗幟不見了", 344, 124, 22, "missing", "easy", (v, c) => v === 0 ? `<line x1="344" y1="144" x2="344" y2="112" ${st(c, 0.9)}/><polygon points="344,112 372,120 344,128" fill="${c.c("#f7d05b", "white")}" ${st(c, 0.7)}/>` : ""),
      slot("sun", "左上太陽笑臉消失", 76, 56, 28, "expression", "easy", (v, c) => D.sun(76, 56, 18, c.c("#f7d05b", "white"), c, 8) + (v === 0 ? `<circle cx="70" cy="53" r="2" fill="${c.ink}"/><circle cx="82" cy="53" r="2" fill="${c.ink}"/>` + D.smile(76, 59, 5, "happy", c) : "")),
      slot("hbL", "左熱氣球換顏色", 92, 168, 30, "color", "easy", (v, c) => `<ellipse cx="92" cy="156" rx="22" ry="26" fill="${v === 0 ? c.c("#ef7d88", "white") : c.c("#7ca9d8", "hatch")}" ${st(c, 0.9)}/><rect x="82" y="192" width="20" height="14" rx="2" fill="${c.c("#c89362", "mid")}" ${st(c, 0.75)}/>`),
      slot("hbR", "右熱氣球不見了", 508, 168, 30, "missing", "easy", (v, c) => v === 0 ? `<ellipse cx="508" cy="156" rx="22" ry="26" fill="${c.c("#f7d05b", "hatch")}" ${st(c, 0.9)}/><rect x="498" y="192" width="20" height="14" rx="2" fill="${c.c("#c89362", "mid")}" ${st(c, 0.75)}/>` : ""),
      slot("cl1", "左下雲朵不見了", 136, 294, 34, "missing", "easy", (v, c) => v === 0 ? D.cloud(136, 294, 30, c.c("#fff", "white"), c) : ""),
      slot("cl2", "中間雲朵常駐/多一星", 300, 302, 34, "extra", "medium", (v, c) => D.cloud(300, 304, 36, c.c("#fff", "white"), c) + (v === 1 ? D.star(300, 308, 12, c.c("#f7d05b", "hatch"), c) : "")),
      slot("cl3", "右下雲朵換色", 464, 294, 34, "color", "easy", (v, c) => D.cloud(464, 294, 30, v === 0 ? c.c("#fff", "white") : c.c("#f7d6e0", "hatch"), c)),
      slot("bd1", "右上小鳥方向反了", 522, 68, 22, "flip", "medium", (v, c) => D.bird(522, 68, 13, c.c("#ef7d88", "mid"), c, v === 0 ? -1 : 1)),
      slot("st1", "城堡中央愛心變星星", 300, 214, 20, "shape", "medium", (v, c) => v === 0 ? D.heart(300, 214, 11, c.c("#ef7d88", "hatch"), c) : D.star(300, 214, 11, c.c("#f7d05b", "white"), c)),
      slot("wL", "左塔小窗戶變圓窗", 256, 232, 18, "shape", "hard", (v, c) => v === 0 ? `<rect x="248" y="224" width="16" height="18" rx="2" fill="${c.c("#7ca9d8", "white")}" ${st(c, 0.7)}/>` : `<circle cx="256" cy="233" r="9" fill="${c.c("#f7d05b", "hatch")}" ${st(c, 0.7)}/>`),
      slot("wR", "右塔小窗戶不見了", 344, 232, 18, "missing", "hard", (v, c) => v === 0 ? `<rect x="336" y="224" width="16" height="18" rx="2" fill="${c.c("#7ca9d8", "hatch")}" ${st(c, 0.7)}/>` : ""),
      slot("bn", "左雲朵上多小兔", 192, 266, 24, "extra", "easy", (v, c) => v === 1 ? D.bunny(192, 268, 18, c.c("#fffdf6", "white"), c) : ""),
      slot("br", "右雲朵上多小熊", 412, 266, 24, "extra", "easy", (v, c) => v === 1 ? D.bear(412, 268, 18, c.c("#c79362", "mid"), c) : ""),
      slot("sp1", "天空中央偏左多閃亮星", 184, 52, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(184, 52, 11, c.c("#f7d05b", "hatch"), c) : ""),
      slot("sp2", "天空中央偏右多閃亮星", 424, 52, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(424, 52, 11, c.c("#ef7d88", "hatch"), c) : ""),
      slot("bln", "城堡中上多一顆氣球", 300, 148, 22, "extra", "medium", (v, c) => v === 1 ? D.balloon(300, 142, 14, c.c("#ef7d88", "hatch"), c, 28) : ""),
      slot("bf1", "左下彩虹旁多蝴蝶", 174, 212, 18, "extra", "hard", (v, c) => v === 1 ? D.butterfly(174, 212, 11, c.c("#f7d05b", "hatch"), c) : ""),
      slot("bf2", "右下彩虹旁多蝴蝶", 426, 212, 18, "extra", "hard", (v, c) => v === 1 ? D.butterfly(426, 212, 11, c.c("#9c7ec4", "hatch"), c) : ""),
      slot("fwrL", "下方左多一朵小花", 88, 344, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(88, 344, 10, c.c("#f28fa2", "hatch"), c.c("#f7d05b", "dark"), c) : ""),
      slot("fwrR", "下方右多一朵小花", 516, 344, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(516, 344, 10, c.c("#f7d05b", "hatch"), c.c("#df4f4b", "dark"), c) : ""),
      slot("ht", "左下雲上多一顆愛心", 216, 342, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(216, 342, 9, c.c("#ef7d88", "hatch"), c) : ""),
      slot("mu", "右下雲上多一個音符", 384, 342, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(384, 342, 12, c.c("#7ca9d8", "dark"), c) : ""),
      slot("st2", "頂端中央多一顆星", 300, 48, 18, "extra", "medium", (v, c) => v === 1 ? D.star(300, 48, 12, c.c("#f7d05b", "hatch"), c) : "")
    ]
  });

  /* 8. 魔法貓咪・星空屋頂 */
  registerScene({
    id: "toon-magiccat",
    cat: "toon",
    name: "魔法貓咪・星空屋頂",
    sub: "巫師帽、星月與掃把",
    trivia: "在童話故事裡，戴尖帽子的小貓常常坐在屋頂上看星星、調配讓大家開心的幸福魔法藥水。",
    chat: "如果您會一種可愛的小魔法，最想變出什麼東西來分享給大家？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="282" fill="${ctx.bg("#2c3159")}"/>
        <polygon points="0,380 0,294 300,204 600,294 600,380" fill="${ctx.c("#695a7d", "hatch-soft")}" ${st(ctx, 1.1)}/>
        <rect x="436" y="182" width="44" height="62" fill="${ctx.c("#8a685e", "mid")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("moon", "滿月變彎月", 104, 72, 34, "shape", "easy", (v, c) => v === 0 ? `<circle cx="104" cy="72" r="28" fill="${c.c("#fbe38e", "white")}" ${st(c)}/>` : D.crescent(104, 72, 28, c.c("#fbe38e", "hatch"), c)),
      slot("cat", "屋頂魔法貓睜眼/閉眼", 300, 178, 34, "expression", "easy", (v, c) => D.cat(300, 184, 26, c.c("#4a4552", "dark"), c, v === 0 ? "happy" : "sleep")),
      slot("hat", "貓咪巫師帽顏色不同", 300, 140, 26, "color", "easy", (v, c) => `<ellipse cx="300" cy="148" rx="26" ry="6" fill="${v === 0 ? c.c("#9c7ec4", "white") : c.c("#ef7d88", "hatch")}" ${st(c, 0.8)}/><polygon points="282,146 300,104 318,146" fill="${v === 0 ? c.c("#9c7ec4", "white") : c.c("#ef7d88", "hatch")}" ${st(c, 0.8)}/>`),
      slot("cl1", "左空雲朵不見了", 216, 72, 26, "missing", "easy", (v, c) => v === 0 ? D.cloud(216, 72, 16, c.c("#cfd6e6", "white"), c) : ""),
      slot("cl2", "右空多一朵雲", 494, 72, 26, "extra", "easy", (v, c) => v === 1 ? D.cloud(494, 72, 16, c.c("#cfd6e6", "hatch"), c) : ""),
      slot("st1", "左上星星變閃亮星", 42, 152, 20, "shape", "medium", (v, c) => v === 0 ? D.star(42, 152, 11, c.c("#fbe38e", "white"), c) : D.sparkle(42, 152, 12, c.c("#fbe38e", "hatch"), c)),
      slot("st2", "中右星星數量不同", 386, 68, 22, "count", "medium", (v, c) => D.star(378, 62, 9, c.c("#fbe38e", "white"), c) + (v === 0 ? D.star(398, 78, 7, c.c("#fbe38e", "hatch"), c) : "")),
      slot("brm", "煙囪旁飛著掃把不見", 464, 134, 26, "missing", "easy", (v, c) => v === 0 ? `<line x1="436" y1="138" x2="494" y2="122" stroke="${c.c("#d99c52", "white")}" stroke-width="5" stroke-linecap="round"/><polygon points="436,138 416,132 420,150" fill="${c.c("#f7d05b", "hatch")}" ${st(c, 0.7)}/>` : ""),
      slot("owl", "煙囪上多一隻貓頭鷹", 458, 174, 22, "extra", "easy", (v, c) => v === 1 ? D.bird(458, 174, 13, c.c("#c79362", "mid"), c, -1) : ""),
      slot("bk1", "屋頂左魔法書不見", 184, 286, 26, "missing", "easy", (v, c) => v === 0 ? D.book(184, 286, 40, 14, c.c("#ef7d88", "hatch"), c, true) : ""),
      slot("pot", "屋頂中魔法鍋冒泡泡", 300, 304, 30, "extra", "easy", (v, c) => `<circle cx="300" cy="316" r="24" fill="${c.c("#3e3546", "dark")}" ${st(c, 0.95)}/>` + (v === 1 ? `<circle cx="290" cy="282" r="7" fill="${c.c("#77b887", "white")}" ${st(c, 0.7)}/><circle cx="312" cy="274" r="6" fill="${c.c("#f7d05b", "hatch")}" ${st(c, 0.7)}/>` : "")),
      slot("bn", "屋頂右邊多一隻小兔", 412, 294, 26, "extra", "easy", (v, c) => v === 1 ? D.bunny(412, 298, 20, c.c("#fffdf6", "white"), c) : ""),
      slot("ln", "左角掛著小燈籠", 122, 232, 22, "extra", "medium", (v, c) => v === 1 ? D.lantern(122, 232, 13, c.c("#f7d05b", "hatch"), c, true) : ""),
      slot("bl", "右上飛著紫色氣球", 542, 134, 22, "color", "medium", (v, c) => D.balloon(542, 128, 15, v === 0 ? c.c("#9c7ec4", "white") : c.c("#ef7d88", "hatch"), c, 32)),
      slot("ht", "貓咪左邊多一顆愛心", 242, 168, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(242, 168, 10, c.c("#ef7d88", "hatch"), c) : ""),
      slot("mu", "貓咪右邊多音符", 362, 168, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(362, 168, 12, c.c("#fbe38e", "white"), c) : ""),
      slot("sp1", "左下角多閃亮星", 68, 336, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(68, 336, 11, c.c("#fbe38e", "white"), c) : ""),
      slot("sp2", "右下角多閃亮星", 532, 336, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(532, 336, 11, c.c("#fbe38e", "white"), c) : ""),
      slot("fl1", "屋頂左下多一朵花", 136, 344, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(136, 344, 10, c.c("#f28fa2", "hatch"), c.c("#f7d05b", "dark"), c) : ""),
      slot("fl2", "屋頂右下多一顆星", 464, 344, 18, "extra", "hard", (v, c) => v === 1 ? D.star(464, 344, 10, c.c("#f7d05b", "hatch"), c) : ""),
      slot("bf", "左中多一隻蝴蝶", 174, 178, 18, "extra", "hard", (v, c) => v === 1 ? D.butterfly(174, 178, 11, c.c("#f28fa2", "hatch"), c) : ""),
      slot("gft", "魔法書旁多小禮物", 216, 344, 20, "extra", "medium", (v, c) => v === 1 ? D.gift(216, 344, 26, 22, c.c("#7ca9d8", "hatch"), c.c("#f7d05b", "white"), c, true) : ""),
      slot("st3", "中上多一顆亮星", 300, 46, 18, "extra", "hard", (v, c) => v === 1 ? D.star(300, 46, 10, c.c("#fbe38e", "white"), c) : ""),
      slot("cc", "右中多一杯熱可可", 386, 346, 18, "extra", "hard", (v, c) => v === 1 ? D.mug(386, 346, 9, c.c("#ef7d88", "hatch"), c, true) : "")
    ]
  });

  /* 9. 農場日常・快樂小動物 */
  registerScene({
    id: "toon-farm",
    cat: "toon",
    name: "農場日常・快樂小動物",
    sub: "紅穀倉、圍欄與小動物",
    trivia: "農場裡的大紅穀倉傳統上漆成紅色，是因為早期農夫用含氧化鐵的天然塗料防霉又醒目。",
    chat: "小時候去過農場看動物嗎？最喜歡餵小兔子、綿羊還是小鴨子？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="202" fill="${ctx.bg("#dceef8")}"/>
        <path d="M0,202 Q180,162 360,202 T600,192 L600,380 L0,380 Z" fill="${ctx.bg("#b8dba3")}"/>
        <!-- Red barn -->
        <rect x="216" y="156" width="168" height="114" fill="${ctx.c("#d8564f", "hatch-soft")}" ${st(ctx, 1.1)}/>
        <polygon points="196,156 300,92 404,156" fill="${ctx.c("#b3403a", "dark")}" ${st(ctx)}/>
        <rect x="268" y="204" width="64" height="66" fill="${ctx.c("#fffdf6", "white")}" ${st(ctx)}/>
        <line x1="268" y1="204" x2="332" y2="270" ${st(ctx, 0.8)}/>
        <line x1="332" y1="204" x2="268" y2="270" ${st(ctx, 0.8)}/>
        <!-- Fence -->
        <line x1="0" y1="242" x2="216" y2="242" stroke="${ctx.c("#c89362", "mid")}" stroke-width="6"/>
        <line x1="384" y1="242" x2="600" y2="242" stroke="${ctx.c("#c89362", "mid")}" stroke-width="6"/>
      `;
    },
    slots: [
      slot("sun", "左上太陽笑臉消失", 76, 56, 28, "expression", "easy", (v, c) => D.sun(76, 56, 18, c.c("#f7d05b", "white"), c, 8) + (v === 0 ? `<circle cx="70" cy="53" r="2" fill="${c.ink}"/><circle cx="82" cy="53" r="2" fill="${c.ink}"/>` + D.smile(76, 59, 5, "happy", c) : "")),
      slot("cl1", "天空雲朵不見了", 184, 62, 26, "missing", "easy", (v, c) => v === 0 ? D.cloud(184, 62, 16, c.c("#fff", "white"), c) : ""),
      slot("cl2", "右空多一朵雲", 456, 62, 26, "extra", "easy", (v, c) => v === 1 ? D.cloud(456, 62, 16, c.c("#fff", "hatch"), c) : ""),
      slot("bd", "右上飛鳥方向反了", 542, 72, 22, "flip", "medium", (v, c) => D.bird(542, 72, 12, c.c("#f29d38", "mid"), c, v === 0 ? -1 : 1)),
      slot("bw", "穀倉上窗變星星", 300, 148, 22, "shape", "easy", (v, c) => v === 0 ? `<circle cx="300" cy="148" r="14" fill="${c.c("#fffdf6", "white")}" ${st(c, 0.85)}/>` : D.star(300, 148, 14, c.c("#f7d05b", "hatch"), c)),
      slot("trL", "左邊大樹變松樹", 68, 206, 36, "shape", "easy", (v, c) => v === 0 ? D.tree(68, 214, 34, c.c("#589660", "light"), c.c("#8c6239", "dark"), c) : D.pine(68, 226, 32, c.c("#4f8760", "hatch"), c.c("#8c6239", "dark"), c)),
      slot("trR", "右邊大樹不見了", 538, 204, 34, "missing", "easy", (v, c) => v === 0 ? D.tree(538, 212, 32, c.c("#64a668", "light"), c.c("#8c6239", "dark"), c) : ""),
      slot("br", "左下小熊出現/消失", 168, 304, 28, "missing", "easy", (v, c) => v === 0 ? D.bear(168, 308, 22, c.c("#c79362", "mid"), c) : ""),
      slot("bn", "中下小兔換成貓咪", 300, 314, 28, "shape", "easy", (v, c) => v === 0 ? D.bunny(300, 318, 22, c.c("#fffdf6", "white"), c) : D.cat(300, 318, 22, c.c("#f2b67d", "hatch"), c)),
      slot("ct", "右下小貓醒/睡", 436, 304, 28, "expression", "medium", (v, c) => D.cat(436, 308, 22, c.c("#e6a866", "light"), c, v === 0 ? "happy" : "sleep")),
      slot("fl1", "左下花朵顏色不同", 68, 336, 22, "color", "medium", (v, c) => D.flower(68, 336, 12, v === 0 ? c.c("#f7d05b", "white") : c.c("#ef7d88", "hatch"), c.c("#df4f4b", "dark"), c)),
      slot("fl2", "右下多一朵鬱金香", 538, 336, 22, "extra", "medium", (v, c) => v === 1 ? D.tulip(538, 334, 15, c.c("#ef7d88", "hatch"), c) : ""),
      slot("bf", "左空多蝴蝶", 136, 152, 20, "extra", "medium", (v, c) => v === 1 ? D.butterfly(136, 152, 12, c.c("#f7d05b", "hatch"), c) : ""),
      slot("msh", "左圍欄前多蘑菇", 104, 272, 22, "extra", "medium", (v, c) => v === 1 ? D.mushroom(104, 272, 14, c.c("#d8564f", "hatch"), c, 3) : ""),
      slot("ap", "右草地多一顆蘋果", 488, 278, 18, "extra", "hard", (v, c) => v === 1 ? `<circle cx="488" cy="278" r="11" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.8)}/>` : ""),
      slot("flg", "穀倉屋頂旗幟方向反", 300, 72, 22, "flip", "easy", (v, c) => `<line x1="300" y1="92" x2="300" y2="62" ${st(c, 0.9)}/><polygon points="300,62 ${v === 0 ? 328 : 272},70 300,78" fill="${c.c("#f7d05b", "hatch")}" ${st(c, 0.7)}/>`),
      slot("st", "右圍欄上多一隻小鳥", 464, 228, 20, "extra", "medium", (v, c) => v === 1 ? D.bird(464, 228, 11, c.c("#7ca9d8", "mid"), c, -1) : ""),
      slot("ht", "門前上方多一顆愛心", 242, 188, 16, "extra", "hard", (v, c) => v === 1 ? D.heart(242, 188, 9, c.c("#f7d05b", "white"), c) : ""),
      slot("sp", "穀倉右上閃亮星", 362, 188, 16, "extra", "hard", (v, c) => v === 1 ? D.sparkle(362, 188, 9, c.c("#f7d05b", "white"), c) : ""),
      slot("mu", "左小熊頭上音符", 168, 246, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(168, 246, 11, c.c("#7ca9d8", "dark"), c) : ""),
      slot("bln", "右空多一顆氣球", 412, 118, 22, "extra", "easy", (v, c) => v === 1 ? D.balloon(412, 112, 14, c.c("#ef7d88", "hatch"), c, 32) : ""),
      slot("lf", "左下角落多落葉", 122, 352, 18, "extra", "hard", (v, c) => v === 1 ? D.leaf(122, 356, 12, -28, c.c("#f29d38", "hatch"), c) : ""),
      slot("gft", "草地中右多小禮物", 368, 352, 20, "extra", "hard", (v, c) => v === 1 ? D.gift(368, 352, 26, 20, c.c("#7ca9d8", "hatch"), c.c("#fff", "white"), c, true) : ""),
      slot("fl3", "草地左下小花變兩朵", 232, 344, 20, "count", "hard", (v, c) => D.flower(224, 344, 9, c.c("#f28fa2", "white"), c.c("#f7d05b", "dark"), c) + (v === 1 ? D.flower(244, 348, 8, c.c("#7ca9d8", "hatch"), c.c("#f7d05b", "dark"), c) : ""))
    ]
  });

  /* 10. 迷你賽車・玩具小鎮 */
  registerScene({
    id: "toon-race",
    cat: "toon",
    name: "迷你賽車・玩具小鎮",
    sub: "可愛賽車、旗幟與氣球",
    trivia: "賽車比賽終點的黑白格子旗叫做「方格旗」，揮動方格旗代表所有車手已經完成比賽囉！",
    chat: "您小時候有沒有最喜歡的玩具車或遊戲？現在偶爾也會想回味嗎？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="206" fill="${ctx.bg("#dceef8")}"/>
        <path d="M0,206 Q160,174 340,206 T600,192 L600,256 L0,256 Z" fill="${ctx.bg("#b4d89e")}"/>
        <rect x="0" y="256" width="600" height="124" fill="${ctx.bg("#8c929c")}"/>
        <line x1="0" y1="318" x2="600" y2="318" stroke="#fff" stroke-width="5" stroke-dasharray="22,16"/>
      `;
    },
    slots: [
      slot("bnt", "上方彩旗顏色數量不同", 300, 38, 36, "count", "easy", (v, c) => D.bunting(60, 26, 540, 26, v === 0 ? 8 : 6, [c.c("#ef7d88", "hatch"), c.c("#f7d05b", "white"), c.c("#7ca9d8", "mid")], c)),
      slot("sun", "左上太陽笑臉不見", 76, 86, 26, "expression", "easy", (v, c) => D.sun(76, 86, 17, c.c("#f7d05b", "white"), c, 7) + (v === 0 ? `<circle cx="70" cy="83" r="1.8" fill="${c.ink}"/><circle cx="82" cy="83" r="1.8" fill="${c.ink}"/>` + D.smile(76, 89, 5, "happy", c) : "")),
      slot("cl1", "中左雲朵不見了", 216, 86, 26, "missing", "easy", (v, c) => v === 0 ? D.cloud(216, 86, 16, c.c("#fff", "white"), c) : ""),
      slot("cl2", "右空多一朵雲", 436, 86, 26, "extra", "easy", (v, c) => v === 1 ? D.cloud(436, 86, 16, c.c("#fff", "hatch"), c) : ""),
      slot("bl1", "左氣球顏色不同", 142, 134, 24, "color", "easy", (v, c) => D.balloon(142, 128, 16, v === 0 ? c.c("#ef7d88", "white") : c.c("#77b887", "hatch"), c, 44)),
      slot("bl2", "右氣球不見了", 522, 128, 24, "missing", "easy", (v, c) => v === 0 ? D.balloon(522, 122, 16, c.c("#f7d05b", "hatch"), c, 44) : ""),
      slot("trL", "左邊大樹變松樹", 54, 224, 32, "shape", "easy", (v, c) => v === 0 ? D.tree(54, 232, 30, c.c("#589660", "light"), c.c("#8c6239", "dark"), c) : D.pine(54, 242, 28, c.c("#4f8760", "hatch"), c.c("#8c6239", "dark"), c)),
      slot("trR", "右邊大樹不見了", 548, 224, 32, "missing", "easy", (v, c) => v === 0 ? D.tree(548, 232, 30, c.c("#64a668", "light"), c.c("#8c6239", "dark"), c) : ""),
      slot("car1", "紅賽車換顏色", 184, 294, 38, "color", "easy", (v, c) => `<g transform="translate(184,294)"><path d="M-42,6 L-36,-14 L18,-14 L38,6 Z" fill="${v === 0 ? c.c("#df4f4b", "white") : c.c("#7ca9d8", "hatch")}" ${st(c, 0.95)}/><circle cx="-24" cy="12" r="11" fill="${c.c("#3e3532", "dark")}"/><circle cx="24" cy="12" r="11" fill="${c.c("#3e3532", "dark")}"/></g>`),
      slot("car2", "黃賽車方向反了", 412, 336, 38, "flip", "easy", (v, c) => `<g transform="translate(412,336) scale(${v === 0 ? 1 : -1},1)"><path d="M-40,6 L-32,-14 L16,-14 L36,6 Z" fill="${c.c("#f7d05b", "light")}" ${st(c, 0.95)}/><circle cx="-22" cy="12" r="10" fill="${c.c("#3e3532", "dark")}"/><circle cx="22" cy="12" r="10" fill="${c.c("#3e3532", "dark")}"/></g>`),
      slot("flg", "終點旗幟圖案不同", 300, 198, 28, "shape", "medium", (v, c) => `<line x1="300" y1="256" x2="300" y2="178" ${st(c, 1.1)}/><rect x="300" y="178" width="38" height="26" fill="${v === 0 ? c.pat("check") : c.c("#df4f4b", "hatch")}" ${st(c, 0.8)}/>`),
      slot("bn", "觀眾席左邊小熊", 184, 212, 24, "missing", "medium", (v, c) => v === 0 ? D.bear(184, 214, 18, c.c("#c79362", "mid"), c) : ""),
      slot("cat", "觀眾席右邊多小貓", 412, 212, 24, "extra", "easy", (v, c) => v === 1 ? D.cat(412, 214, 18, c.c("#f2b67d", "light"), c) : ""),
      slot("cn1", "左路邊三角錐不見", 76, 336, 20, "missing", "medium", (v, c) => v === 0 ? `<polygon points="76,316 62,350 90,350" fill="${c.c("#f29d38", "hatch")}" ${st(c, 0.8)}/>` : ""),
      slot("cn2", "右路邊多一個三角錐", 522, 294, 20, "extra", "medium", (v, c) => v === 1 ? `<polygon points="522,274 508,308 536,308" fill="${c.c("#f29d38", "hatch")}" ${st(c, 0.8)}/>` : ""),
      slot("st1", "紅車上方星星變閃亮", 184, 256, 18, "shape", "hard", (v, c) => v === 0 ? D.star(184, 256, 10, c.c("#f7d05b", "white"), c) : D.sparkle(184, 256, 11, c.c("#f7d05b", "hatch"), c)),
      slot("st2", "終點下方多一顆星", 300, 344, 18, "extra", "hard", (v, c) => v === 1 ? D.star(300, 344, 11, c.c("#f7d05b", "hatch"), c) : ""),
      slot("bd", "右上天空多一隻小鳥", 342, 118, 20, "extra", "medium", (v, c) => v === 1 ? D.bird(342, 118, 11, c.c("#ef7d88", "mid"), c, 1) : ""),
      slot("fl1", "草坡左多一朵小花", 112, 232, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(112, 232, 9, c.c("#f28fa2", "hatch"), c.c("#f7d05b", "dark"), c) : ""),
      slot("fl2", "草坡右多一朵小花", 488, 232, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(488, 232, 9, c.c("#f7d05b", "hatch"), c.c("#df4f4b", "dark"), c) : ""),
      slot("ht", "右觀眾頭上多愛心", 412, 168, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(412, 168, 9, c.c("#ef7d88", "hatch"), c) : ""),
      slot("mu", "左觀眾頭上多音符", 184, 168, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(184, 168, 11, c.c("#7ca9d8", "dark"), c) : ""),
      slot("bf", "中左草坡多蝴蝶", 242, 212, 18, "extra", "hard", (v, c) => v === 1 ? D.butterfly(242, 212, 11, c.c("#f7d05b", "hatch"), c) : ""),
      slot("gft", "右下路面多獎盃/禮物", 522, 344, 22, "extra", "medium", (v, c) => v === 1 ? D.gift(522, 344, 26, 22, c.c("#f7d05b", "hatch"), c.c("#df4f4b", "dark"), c, true) : "")
    ]
  });
})();
