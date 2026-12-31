/* 生活主題：10 個原創場景，每個場景內含 24 個不重疊的差異槽位 */
(function () {
  "use strict";
  const { registerScene, slot, draw: D } = window.STD;
  const st = D.st;

  /* 1. 早餐店・晨間時光 */
  registerScene({
    id: "life-breakfast",
    cat: "life",
    name: "早餐店・晨間時光",
    sub: "豆漿、蛋餅與窗邊",
    trivia: "台灣早餐店文化非常多元，從傳統燒餅油條、飯糰到蛋餅、吐司與大冰奶，開啟活力的一天。",
    chat: "您早上最常吃什麼？去早餐店必點的飲料是什麼？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="236" fill="${ctx.bg("#fff8e8")}"/>
        <rect x="0" y="236" width="600" height="144" fill="${ctx.bg("#e6cfa8")}"/>
        <rect x="190" y="48" width="220" height="128" rx="4" fill="${ctx.c("#d8eef8", "light")}" ${st(ctx)}/>
        <line x1="300" y1="48" x2="300" y2="176" ${st(ctx, 0.9)}/>
        <rect x="90" y="256" width="420" height="26" rx="5" fill="${ctx.c("#c89362", "mid")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("cl", "左牆時鐘時間不一樣", 88, 98, 28, "flip", "easy", (v, c) => D.clock(88, 98, 24, c.c("#7ca9d8", "light"), c, v === 0 ? -90 : 0, v === 0 ? 0 : 120)),
      slot("menu", "右牆菜單多一顆愛心", 506, 108, 32, "extra", "medium", (v, c) => `<rect x="474" y="64" width="64" height="86" rx="4" fill="${c.c("#fffdf8", "white")}" ${st(c)}/><line x1="484" y1="84" x2="528" y2="84" ${st(c, 0.7)}/><line x1="484" y1="100" x2="528" y2="100" ${st(c, 0.7)}/><line x1="484" y1="116" x2="520" y2="116" ${st(c, 0.7)}/>` + (v === 1 ? D.heart(506, 134, 8, c.c("#ef7d88", "hatch"), c) : "")),
      slot("sun", "窗外太陽不見了", 242, 84, 24, "missing", "easy", (v, c) => v === 0 ? D.sun(242, 84, 14, c.c("#f7d05b", "white"), c, 7) : ""),
      slot("cl1", "窗外多一朵雲", 352, 84, 26, "extra", "easy", (v, c) => v === 1 ? D.cloud(352, 84, 16, c.c("#fff", "hatch"), c) : ""),
      slot("bd", "窗外小鳥方向反了", 248, 148, 22, "flip", "hard", (v, c) => D.bird(248, 148, 11, c.c("#f29d38", "mid"), c, v === 0 ? 1 : -1)),
      slot("plW", "窗台小盆栽葉數不同", 352, 152, 24, "count", "medium", (v, c) => D.potPlant(352, 154, 18, c.c("#c8724b", "mid"), c.c("#64a668", "light"), c, v === 0 ? 3 : 5)),
      slot("cup1", "熱豆漿杯子換顏色", 184, 232, 24, "color", "easy", (v, c) => D.mug(184, 234, 14, v === 0 ? c.c("#7ca9d8", "white") : c.c("#ef7d88", "hatch"), c, true)),
      slot("egg", "餐盤荷包蛋數量不同", 300, 242, 34, "count", "easy", (v, c) => `<ellipse cx="300" cy="248" rx="44" ry="14" fill="${c.c("#fff", "white")}" ${st(c, 0.85)}/><ellipse cx="286" cy="244" rx="14" ry="9" fill="#fff" ${st(c, 0.7)}/><circle cx="286" cy="244" r="5" fill="${c.c("#f7b731", "hatch")}"/>` + (v === 1 ? `<ellipse cx="316" cy="244" rx="14" ry="9" fill="#fff" ${st(c, 0.7)}/><circle cx="316" cy="244" r="5" fill="${c.c("#f7b731", "hatch")}"/>` : "")),
      slot("tst", "右邊吐司換成杯子蛋糕", 418, 232, 26, "shape", "easy", (v, c) => v === 0 ? `<rect x="398" y="216" width="40" height="36" rx="7" fill="${c.c("#f2d09c", "light")}" ${st(c, 0.85)}/><rect x="404" y="222" width="28" height="24" rx="4" fill="${c.c("#fff9ec", "white")}" ${st(c, 0.6)}/>` : D.cupcake(418, 232, 20, c.c("#f2a6b3", "hatch"), c.c("#c89362", "mid"), c, true)),
      slot("stm", "左杯子熱氣不見了", 184, 198, 20, "missing", "hard", (v, c) => v === 0 ? D.sparkle(184, 198, 8, c.c("#f7d05b", "white"), c) : ""),
      slot("sp", "餐盤前多一朵小花裝飾", 300, 304, 22, "extra", "medium", (v, c) => v === 1 ? D.flower(300, 304, 11, c.c("#f28fa2", "hatch"), c.c("#f7c948", "dark"), c) : ""),
      slot("cat", "桌左椅子多一隻小貓", 68, 294, 28, "extra", "easy", (v, c) => v === 1 ? D.cat(68, 296, 20, c.c("#f2b67d", "light"), c) : ""),
      slot("bn", "桌右地板小熊眼睛閉著", 532, 294, 28, "expression", "medium", (v, c) => v === 0 ? D.bear(532, 296, 20, c.c("#c79362", "mid"), c) : D.bunny(532, 296, 20, c.c("#fffdf6", "white"), c)),
      slot("ap", "左桌角蘋果變橘子", 122, 240, 20, "color", "medium", (v, c) => `<circle cx="122" cy="240" r="12" fill="${v === 0 ? c.c("#df4f4b", "white") : c.c("#f29d38", "hatch")}" ${st(c, 0.8)}/><line x1="122" y1="228" x2="125" y2="220" ${st(c, 0.8)}/>`),
      slot("bk", "桌下左側多兩本書", 192, 328, 26, "extra", "medium", (v, c) => v === 1 ? D.book(192, 324, 42, 12, c.c("#7ca9d8", "white"), c, true) + D.book(192, 338, 42, 12, c.c("#ef7d88", "hatch"), c, true) : ""),
      slot("plL", "左牆角盆栽不見了", 48, 224, 24, "missing", "easy", (v, c) => v === 0 ? D.potPlant(48, 226, 20, c.c("#c8724b", "hatch"), c.c("#64a668", "light"), c, 4) : ""),
      slot("bnt", "上方多一串小彩旗", 300, 24, 34, "extra", "medium", (v, c) => v === 1 ? D.bunting(180, 18, 420, 18, 6, [c.c("#ef7d88", "hatch"), c.c("#f7d05b", "white"), c.c("#7ca9d8", "mid")], c) : ""),
      slot("st1", "左上牆面星星不見了", 152, 64, 18, "missing", "hard", (v, c) => v === 0 ? D.star(152, 64, 10, c.c("#f7d05b", "white"), c) : ""),
      slot("ht1", "右上牆面多一顆愛心", 442, 64, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(442, 64, 10, c.c("#ef7d88", "hatch"), c) : ""),
      slot("stL", "右桌角胡椒罐不見了", 476, 240, 18, "missing", "hard", (v, c) => v === 0 ? `<rect x="468" y="226" width="16" height="24" rx="4" fill="${c.c("#fffdf6", "white")}" ${st(c, 0.8)}/><rect x="468" y="222" width="16" height="6" rx="2" fill="${c.c("#7a7066", "dark")}"/>` : ""),
      slot("flR", "地面右中多一顆球", 408, 336, 20, "extra", "hard", (v, c) => v === 1 ? `<circle cx="408" cy="336" r="14" fill="${c.c("#7ca9d8", "hatch")}" ${st(c, 0.85)}/>` : ""),
      slot("cupC", "右牆上方多一個音符", 454, 202, 20, "extra", "hard", (v, c) => v === 1 ? D.musicNote(454, 202, 12, c.c("#ef7d88", "dark"), c) : ""),
      slot("mu", "左牆上方多一個音符", 146, 134, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(146, 134, 12, c.c("#7ca9d8", "dark"), c) : ""),
      slot("ft", "右下角地板多一朵花", 482, 344, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(482, 344, 10, c.c("#f7d05b", "hatch"), c.c("#df4f4b", "dark"), c) : "")
    ]
  });

  /* 2. 溫馨書房・午後閱讀 */
  registerScene({
    id: "life-study",
    cat: "life",
    name: "溫馨書房・午後閱讀",
    sub: "書櫃、檯燈與貓咪",
    trivia: "閱讀紙本書時適度讓眼睛休息 20 分鐘、眺望遠方 20 秒，可以讓視力更放鬆喔。",
    chat: "最近有沒有印象最深的一本書或故事？喜歡安靜讀書還是聽點輕音樂？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="252" fill="${ctx.bg("#f3efe6")}"/>
        <rect x="0" y="252" width="600" height="128" fill="${ctx.bg("#d9c2a3")}"/>
        <!-- Bookshelf -->
        <rect x="44" y="54" width="142" height="198" fill="${ctx.c("#b88c60", "light")}" ${st(ctx)}/>
        <line x1="44" y1="118" x2="186" y2="118" ${st(ctx)}/>
        <line x1="44" y1="184" x2="186" y2="184" ${st(ctx)}/>
        <!-- Desk -->
        <rect x="236" y="238" width="318" height="20" rx="4" fill="${ctx.c("#c79b6f", "mid")}" ${st(ctx)}/>
        <rect x="256" y="258" width="18" height="86" fill="${ctx.c("#a87d54", "dark")}" ${st(ctx)}/>
        <rect x="516" y="258" width="18" height="86" fill="${ctx.c("#a87d54", "dark")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("bk1", "書櫃上層書本顏色不同", 92, 92, 26, "color", "easy", (v, c) => D.book(74, 94, 18, 46, v === 0 ? c.c("#df4f4b", "white") : c.c("#4f8f5c", "hatch"), c) + D.book(96, 94, 18, 44, c.c("#7ca9d8", "mid"), c)),
      slot("bk2", "書櫃上層少一本書", 148, 92, 24, "missing", "medium", (v, c) => D.book(138, 94, 16, 44, c.c("#f7d05b", "white"), c) + (v === 0 ? D.book(158, 94, 16, 44, c.c("#9c7ec4", "hatch"), c) : "")),
      slot("bk3", "書櫃中層多一顆地球儀/球", 88, 158, 24, "shape", "easy", (v, c) => v === 0 ? `<circle cx="88" cy="154" r="18" fill="${c.c("#7ca9d8", "light")}" ${st(c, 0.85)}/><path d="M74,178 L102,178" ${st(c, 1.0)}/>` : D.potPlant(88, 164, 18, c.c("#c8724b", "hatch"), c.c("#64a668", "light"), c, 3)),
      slot("bk4", "書櫃中層橫書數量不同", 146, 162, 24, "count", "medium", (v, c) => D.book(146, 174, 48, 14, c.c("#ef7d88", "white"), c, true) + (v === 1 ? D.book(146, 158, 46, 14, c.c("#77b887", "hatch"), c, true) : "")),
      slot("bk5", "書櫃下層多一隻貓頭鷹", 112, 224, 26, "extra", "easy", (v, c) => v === 1 ? D.bird(112, 224, 15, c.c("#c79362", "hatch"), c, 1) : ""),
      slot("win", "窗外月亮變太陽", 358, 98, 34, "shape", "easy", (v, c) => `<rect x="276" y="54" width="164" height="106" rx="4" fill="${v === 0 ? c.c("#d8eef8", "light") : c.c("#36456c", "dark")}" ${st(c)}/>` + (v === 0 ? D.sun(392, 88, 14, c.c("#f7d05b", "white"), c, 7) : D.crescent(392, 88, 14, c.c("#fbe38e", "white"), c))),
      slot("cl", "右牆時鐘時間不同", 516, 98, 28, "flip", "medium", (v, c) => D.clock(516, 98, 24, c.c("#e6c07b", "light"), c, v === 0 ? -90 : -150, v === 0 ? 30 : 120)),
      slot("lmp", "桌上檯燈顏色不同", 284, 206, 28, "color", "easy", (v, c) => `<line x1="284" y1="238" x2="284" y2="202" ${st(c, 1.1)}/><polygon points="262,202 306,202 296,178 272,178" fill="${v === 0 ? c.c("#77b887", "white") : c.c("#f7d05b", "hatch")}" ${st(c, 0.9)}/>`),
      slot("mug", "桌上馬克杯冒熱氣/不見", 348, 222, 22, "missing", "easy", (v, c) => v === 0 ? D.mug(348, 224, 12, c.c("#ef7d88", "hatch"), c, true) : ""),
      slot("stk", "桌上書本數量不同", 428, 220, 28, "count", "medium", (v, c) => D.book(428, 228, 56, 14, c.c("#7ca9d8", "white"), c, true) + (v === 1 ? D.book(428, 212, 50, 14, c.c("#df4f4b", "hatch"), c, true) : "")),
      slot("pl", "桌右盆栽葉數不同", 512, 214, 26, "count", "medium", (v, c) => D.potPlant(512, 218, 20, c.c("#c8724b", "mid"), c.c("#64a668", "light"), c, v === 0 ? 3 : 5)),
      slot("cat", "地毯上小貓睡覺/醒著", 392, 326, 30, "expression", "easy", (v, c) => D.cat(392, 326, 24, c.c("#f2b67d", "light"), c, v === 0 ? "sleep" : "happy")),
      slot("b1", "書櫃頂上多一朵雲/星星", 112, 34, 20, "extra", "hard", (v, c) => v === 1 ? D.star(112, 34, 11, c.c("#f7d05b", "hatch"), c) : ""),
      slot("gl", "桌上多一副眼鏡", 392, 294, 24, "extra", "hard", (v, c) => v === 1 ? `<circle cx="380" cy="294" r="9" fill="none" ${st(c, 0.9)}/><circle cx="404" cy="294" r="9" fill="none" ${st(c, 0.9)}/><line x1="389" y1="294" x2="395" y2="294" ${st(c, 0.9)}/>` : ""),
      slot("mu", "右牆多一個音符", 464, 144, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(464, 144, 12, c.c("#9c7ec4", "dark"), c) : ""),
      slot("bf", "左牆角多一隻蝴蝶", 224, 108, 20, "extra", "medium", (v, c) => v === 1 ? D.butterfly(224, 108, 12, c.c("#f28fa2", "hatch"), c) : ""),
      slot("flL", "左下角地毯多一朵花", 72, 332, 22, "extra", "medium", (v, c) => v === 1 ? D.flower(72, 332, 12, c.c("#f7d05b", "hatch"), c.c("#df4f4b", "dark"), c) : ""),
      slot("ball", "桌下左邊毛線球顏色不同", 316, 332, 22, "color", "easy", (v, c) => `<circle cx="316" cy="332" r="14" fill="${v === 0 ? c.c("#ef7d88", "white") : c.c("#7ca9d8", "hatch")}" ${st(c, 0.85)}/><path d="M306,326 Q316,336 326,326" fill="none" ${st(c, 0.6)}/>`),
      slot("gft", "右下地板禮物盒不見了", 482, 332, 24, "missing", "easy", (v, c) => v === 0 ? D.gift(482, 332, 32, 26, c.c("#77b887", "hatch"), c.c("#f7d05b", "white"), c, true) : ""),
      slot("wCl", "窗戶左邊雲朵不見", 312, 92, 22, "missing", "medium", (v, c) => v === 0 ? D.cloud(312, 92, 14, c.c("#fff", "white"), c) : ""),
      slot("ht", "窗下牆面多一顆愛心", 358, 182, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(358, 182, 10, c.c("#ef7d88", "hatch"), c) : ""),
      slot("ap", "左下地板多一顆蘋果", 156, 326, 20, "extra", "hard", (v, c) => v === 1 ? `<circle cx="156" cy="326" r="12" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.8)}/><line x1="156" y1="314" x2="160" y2="306" ${st(c, 0.8)}/>` : ""),
      slot("sp", "右上角多閃亮星", 564, 52, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(564, 52, 11, c.c("#f7d05b", "hatch"), c) : ""),
      slot("bn", "地毯前緣多一隻小熊玩偶", 216, 318, 24, "extra", "medium", (v, c) => v === 1 ? D.bear(216, 320, 18, c.c("#c79362", "mid"), c) : "")
    ]
  });

  /* 3. 廚房角落・烘焙日常 */
  registerScene({
    id: "life-bakery",
    cat: "life",
    name: "廚房角落・烘焙日常",
    sub: "烤箱、蛋糕與鍋具",
    trivia: "烤餅乾或麵包時滿屋子的香氣，能刺激嗅覺並喚起幸福的回憶，是非常棒的感官活動。",
    chat: "您最喜歡吃哪種麵包或甜點？以前有沒有自己做過點心？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="236" fill="${ctx.bg("#fff6eb")}"/>
        <rect x="0" y="236" width="600" height="144" fill="${ctx.bg("#e8d9c4")}"/>
        <rect x="44" y="216" width="512" height="26" rx="4" fill="${ctx.c("#c79b6f", "mid")}" ${st(ctx)}/>
        <rect x="64" y="242" width="472" height="118" fill="${ctx.c("#f2e4d0", "light")}" ${st(ctx)}/>
        <!-- Oven door -->
        <rect x="220" y="262" width="160" height="84" rx="5" fill="${ctx.c("#d9d0c0", "mid")}" ${st(ctx)}/>
        <rect x="240" y="278" width="120" height="52" rx="3" fill="${ctx.c("#4f463f", "dark")}" ${st(ctx)}/>
        <!-- Wall shelf -->
        <rect x="88" y="106" width="190" height="14" rx="3" fill="${ctx.c("#b88c60", "mid")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("j1", "層架左罐顏色不同", 122, 86, 22, "color", "easy", (v, c) => `<rect x="108" y="68" width="28" height="38" rx="4" fill="${v === 0 ? c.c("#f2a6b3", "white") : c.c("#7ca9d8", "hatch")}" ${st(c, 0.85)}/>`),
      slot("j2", "層架中罐不見了", 182, 86, 22, "missing", "easy", (v, c) => v === 0 ? `<rect x="168" y="72" width="28" height="34" rx="4" fill="${c.c("#f7d05b", "hatch")}" ${st(c, 0.85)}/>` : ""),
      slot("j3", "層架右罐變盆栽", 242, 86, 22, "shape", "medium", (v, c) => v === 0 ? D.mug(242, 88, 12, c.c("#77b887", "white"), c, false) : D.potPlant(242, 92, 16, c.c("#c8724b", "hatch"), c.c("#64a668", "light"), c, 3)),
      slot("cl", "牆中間時鐘時間不同", 362, 86, 26, "flip", "medium", (v, c) => D.clock(362, 86, 22, c.c("#ef7d88", "light"), c, v === 0 ? -60 : 60, v === 0 ? 0 : 180)),
      slot("win", "右上窗戶雲朵數量不同", 494, 92, 30, "count", "easy", (v, c) => `<rect x="444" y="48" width="100" height="84" rx="4" fill="${c.c("#d8eef8", "light")}" ${st(c)}/>` + D.cloud(478, 86, 14, c.c("#fff", "white"), c) + (v === 1 ? D.cloud(518, 102, 12, c.c("#fff", "hatch"), c) : "")),
      slot("ck1", "左杯子蛋糕櫻桃不見", 118, 198, 26, "missing", "easy", (v, c) => D.cupcake(118, 198, 22, c.c("#f2a6b3", "white"), c.c("#c89362", "mid"), c, v === 0)),
      slot("ck2", "中間多一個大蛋糕", 300, 192, 30, "extra", "easy", (v, c) => v === 1 ? `<rect x="266" y="180" width="68" height="36" rx="5" fill="${c.c("#fffdf6", "white")}" ${st(c, 0.85)}/><circle cx="300" cy="172" r="7" fill="${c.c("#df4f4b", "dark")}"/>` : ""),
      slot("ck3", "右邊茶壺變顏色", 428, 198, 26, "color", "medium", (v, c) => `<circle cx="428" cy="198" r="18" fill="${v === 0 ? c.c("#7ca9d8", "white") : c.c("#f7d05b", "hatch")}" ${st(c, 0.85)}/><path d="M444,198 L460,188" ${st(c, 1.0)}/>`),
      slot("ov", "烤箱裡的派不見了", 300, 308, 30, "missing", "easy", (v, c) => v === 0 ? `<path d="M272,316 L328,316 L318,328 L282,328 Z" fill="${c.c("#f29d38", "hatch")}" ${st(c, 0.8)}/><path d="M276,316 C276,298 324,298 324,316 Z" fill="${c.c("#fae187", "white")}" ${st(c, 0.8)}/>` : ""),
      slot("kn", "烤箱旋鈕數量不同", 300, 252, 26, "count", "hard", (v, c) => {
        const xs = v === 0 ? [256, 300, 344] : [272, 328];
        return xs.map((x) => `<circle cx="${x}" cy="252" r="5" fill="${c.c("#fff", "white")}" ${st(c, 0.7)}/>`).join("");
      }),
      slot("cat", "左櫃旁多一隻小貓", 136, 314, 28, "extra", "easy", (v, c) => v === 1 ? D.cat(136, 316, 22, c.c("#f2b67d", "light"), c) : ""),
      slot("drw", "右櫃把手顏色不同", 464, 294, 24, "color", "hard", (v, c) => `<rect x="412" y="274" width="104" height="40" rx="3" fill="${c.c("#e6cfa8", "white")}" ${st(c, 0.8)}/><circle cx="464" cy="294" r="6" fill="${v === 0 ? c.c("#7ca9d8", "white") : c.c("#df4f4b", "hatch")}" ${st(c, 0.7)}/>`),
      slot("ap", "右檯面多一顆蘋果", 512, 204, 20, "extra", "medium", (v, c) => v === 1 ? `<circle cx="512" cy="204" r="12" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.8)}/><line x1="512" y1="192" x2="515" y2="184" ${st(c, 0.8)}/>` : ""),
      slot("ht", "層架下方愛心不見了", 182, 148, 18, "missing", "hard", (v, c) => v === 0 ? D.heart(182, 148, 10, c.c("#ef7d88", "hatch"), c) : ""),
      slot("st1", "左上牆面多一顆星", 48, 62, 18, "extra", "hard", (v, c) => v === 1 ? D.star(48, 62, 10, c.c("#f7d05b", "hatch"), c) : ""),
      slot("mu", "時鐘下方多音符", 362, 144, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(362, 144, 12, c.c("#7ca9d8", "dark"), c) : ""),
      slot("mgL", "左檯面馬克杯方向不同", 206, 202, 20, "color", "medium", (v, c) => D.mug(206, 202, 11, v === 0 ? c.c("#f7d05b", "white") : c.c("#9c7ec4", "hatch"), c, false)),
      slot("flL", "左下地面花朵不見", 52, 344, 20, "missing", "medium", (v, c) => v === 0 ? D.flower(52, 344, 11, c.c("#f28fa2", "white"), c.c("#f7c948", "dark"), c) : ""),
      slot("flR", "右下地面多一個糖果", 554, 342, 20, "extra", "hard", (v, c) => v === 1 ? `<circle cx="554" cy="342" r="10" fill="${c.c("#ef7d88", "hatch")}" ${st(c, 0.8)}/>` : ""),
      slot("bnt", "上方彩旗顏色數量不同", 300, 26, 36, "count", "medium", (v, c) => D.bunting(80, 18, 420, 18, v === 0 ? 6 : 4, [c.c("#ef7d88", "hatch"), c.c("#f7d05b", "white"), c.c("#77b887", "mid")], c)),
      slot("bf", "窗下飛過蝴蝶", 494, 158, 20, "extra", "medium", (v, c) => v === 1 ? D.butterfly(494, 158, 12, c.c("#f7d05b", "hatch"), c) : ""),
      slot("sp", "蛋糕上方閃亮點", 300, 150, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(300, 150, 10, c.c("#f7d05b", "hatch"), c) : ""),
      slot("gft", "右下櫃前多一個餅乾盒", 464, 346, 22, "extra", "medium", (v, c) => v === 1 ? D.gift(464, 346, 30, 22, c.c("#ef7d88", "hatch"), c.c("#fff", "white"), c, true) : ""),
      slot("bnL", "左櫃門圓點不見", 136, 262, 18, "missing", "hard", (v, c) => v === 0 ? D.star(136, 262, 9, c.c("#f7d05b", "white"), c) : "")
    ]
  });

  /* 4. 公園散步・假日午後 */
  registerScene({
    id: "life-park",
    cat: "life",
    name: "公園散步・假日午後",
    sub: "長椅、大樹與花圃",
    trivia: "在綠意盎然的公園散步二十分鐘，能幫助心情放鬆、促進血液循環，是最平價的充電方式。",
    chat: "您家附近有沒有常去的公園？散步時最喜歡看花還是看小動物？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="202" fill="${ctx.bg("#dceef8")}"/>
        <path d="M0,202 Q180,162 360,202 T600,192 L600,380 L0,380 Z" fill="${ctx.bg("#b4d89e")}"/>
        <path d="M180,380 Q290,260 400,260 L460,260 Q360,310 340,380 Z" fill="${ctx.bg("#e8d9c0")}"/>
        <!-- Bench -->
        <rect x="218" y="232" width="164" height="32" rx="4" fill="${ctx.c("#c89362", "mid")}" ${st(ctx)}/>
        <rect x="210" y="264" width="180" height="14" rx="3" fill="${ctx.c("#b37f52", "dark")}" ${st(ctx)}/>
        <rect x="226" y="278" width="12" height="28" fill="${ctx.c("#5a524a", "dark")}"/>
        <rect x="362" y="278" width="12" height="28" fill="${ctx.c("#5a524a", "dark")}"/>
      `;
    },
    slots: [
      slot("sun", "太陽笑臉消失/出現", 84, 58, 30, "expression", "easy", (v, c) => D.sun(84, 58, 20, c.c("#f7d05b", "white"), c, 8) + (v === 0 ? `<circle cx="77" cy="55" r="2.2" fill="${c.ink}"/><circle cx="91" cy="55" r="2.2" fill="${c.ink}"/>` + D.smile(84, 62, 6, "happy", c) : "")),
      slot("cl1", "左中雲朵不見了", 216, 62, 26, "missing", "easy", (v, c) => v === 0 ? D.cloud(216, 62, 16, c.c("#fff", "white"), c) : ""),
      slot("cl2", "右中多一朵雲", 436, 56, 26, "extra", "easy", (v, c) => v === 1 ? D.cloud(436, 56, 16, c.c("#fff", "hatch"), c) : ""),
      slot("bd1", "天空小鳥方向反了", 326, 72, 22, "flip", "medium", (v, c) => D.bird(326, 72, 12, c.c("#f29d38", "mid"), c, v === 0 ? 1 : -1)),
      slot("trL", "左邊大樹變松樹", 88, 206, 36, "shape", "easy", (v, c) => v === 0 ? D.tree(88, 214, 34, c.c("#589660", "light"), c.c("#8c6239", "dark"), c) : D.pine(88, 226, 32, c.c("#4f8760", "hatch"), c.c("#8c6239", "dark"), c)),
      slot("trR", "右邊大樹少一棵", 516, 202, 34, "missing", "easy", (v, c) => v === 0 ? D.tree(516, 210, 32, c.c("#64a668", "light"), c.c("#8c6239", "dark"), c) : ""),
      slot("cat", "長椅左邊小貓換顏色", 252, 224, 24, "color", "easy", (v, c) => D.cat(252, 224, 18, v === 0 ? c.c("#f2b67d", "white") : c.c("#7d8597", "hatch"), c)),
      slot("bn", "長椅右邊多一隻小兔", 342, 222, 24, "extra", "easy", (v, c) => v === 1 ? D.bunny(342, 224, 18, c.c("#fffdf6", "white"), c) : ""),
      slot("bln", "長椅旁綁的氣球不見了", 184, 168, 26, "missing", "easy", (v, c) => v === 0 ? D.balloon(184, 160, 18, c.c("#ef7d88", "hatch"), c, 70) : ""),
      slot("bf1", "左草地蝴蝶顏色不同", 142, 272, 20, "color", "medium", (v, c) => D.butterfly(142, 272, 13, v === 0 ? c.c("#f7d05b", "white") : c.c("#9c7ec4", "hatch"), c)),
      slot("bf2", "右草地多一隻蝴蝶", 458, 268, 20, "extra", "medium", (v, c) => v === 1 ? D.butterfly(458, 268, 12, c.c("#f28fa2", "hatch"), c) : ""),
      slot("fl1", "左下花朵數量不同", 76, 326, 26, "count", "easy", (v, c) => D.flower(64, 328, 11, c.c("#f28fa2", "white"), c.c("#f7c948", "dark"), c) + (v === 1 ? D.flower(92, 320, 10, c.c("#7ca9d8", "hatch"), c.c("#f7c948", "dark"), c) : "")),
      slot("fl2", "左上花坡多一朵鬱金香", 162, 212, 20, "extra", "hard", (v, c) => v === 1 ? D.tulip(162, 212, 14, c.c("#ef7d88", "hatch"), c) : ""),
      slot("fl3", "右下花朵變鬱金香", 516, 322, 24, "shape", "medium", (v, c) => v === 0 ? D.flower(516, 322, 12, c.c("#f7d05b", "white"), c.c("#df4f4b", "dark"), c) : D.tulip(516, 320, 16, c.c("#9c7ec4", "hatch"), c)),
      slot("msh", "右樹下蘑菇不見了", 464, 344, 22, "missing", "medium", (v, c) => v === 0 ? D.mushroom(464, 344, 15, c.c("#d8564f", "hatch"), c, 3) : ""),
      slot("bal", "步道旁多一顆皮球", 242, 336, 22, "extra", "medium", (v, c) => v === 1 ? `<circle cx="242" cy="336" r="14" fill="${c.c("#ef7d88", "hatch")}" ${st(c, 0.85)}/><path d="M230,336 Q242,326 254,336" fill="none" ${st(c, 0.65)}/>` : ""),
      slot("bk", "長椅中間放一本書", 298, 254, 20, "extra", "hard", (v, c) => v === 1 ? D.book(298, 254, 28, 12, c.c("#7ca9d8", "hatch"), c, true) : ""),
      slot("kt", "天空右上風箏不見了", 522, 82, 26, "missing", "easy", (v, c) => v === 0 ? `<polygon points="522,60 542,82 522,104 502,82" fill="${c.c("#ef7d88", "hatch")}" ${st(c, 0.8)}/><line x1="522" y1="104" x2="508" y2="132" ${st(c, 0.65)}/>` : ""),
      slot("br", "小熊從左下方探頭", 142, 346, 22, "extra", "hard", (v, c) => v === 1 ? D.bear(142, 348, 17, c.c("#c79362", "mid"), c) : ""),
      slot("sp", "天空多一顆閃亮星", 268, 114, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(268, 114, 11, c.c("#f7d05b", "hatch"), c) : ""),
      slot("ht", "長椅靠背多一顆愛心", 298, 244, 16, "extra", "hard", (v, c) => v === 1 ? D.heart(298, 240, 8, c.c("#ef7d88", "hatch"), c) : ""),
      slot("lf", "右下角多一片落葉", 408, 346, 18, "extra", "hard", (v, c) => v === 1 ? D.leaf(408, 352, 12, 32, c.c("#f29d38", "hatch"), c) : ""),
      slot("bd2", "左樹頂多一隻小鳥", 88, 134, 18, "extra", "hard", (v, c) => v === 1 ? D.bird(88, 134, 10, c.c("#7ca9d8", "mid"), c, 1) : ""),
      slot("fl4", "中上草坡小花變色", 422, 212, 20, "color", "hard", (v, c) => D.flower(422, 212, 10, v === 0 ? c.c("#f28fa2", "white") : c.c("#7ca9d8", "hatch"), c.c("#f7c948", "dark"), c))
    ]
  });

  /* 5. 咖啡廳・窗邊座位 */
  registerScene({
    id: "life-cafe",
    cat: "life",
    name: "咖啡廳・窗邊座位",
    sub: "拿鐵、甜點與吊燈",
    trivia: "在咖啡廳裡聽著輕柔的背景音樂、聞到咖啡豆香氣，常讓人感覺特別放鬆與專注。",
    chat: "您喜歡喝黑咖啡、拿鐵還是花草茶？進咖啡廳會點哪一款蛋糕？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="252" fill="${ctx.bg("#f8f1e4")}"/>
        <rect x="0" y="252" width="600" height="128" fill="${ctx.bg("#d9c2a3")}"/>
        <!-- Big window -->
        <rect x="176" y="48" width="248" height="148" rx="4" fill="${ctx.c("#d8eef8", "light")}" ${st(ctx)}/>
        <line x1="300" y1="48" x2="300" y2="196" ${st(ctx, 0.9)}/>
        <!-- Round table -->
        <rect x="292" y="264" width="16" height="84" fill="${ctx.c("#5a524a", "dark")}"/>
        <ellipse cx="300" cy="348" rx="48" ry="12" fill="${ctx.c("#5a524a", "dark")}"/>
        <ellipse cx="300" cy="256" rx="116" ry="22" fill="${ctx.c("#d9b98c", "mid")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("lmp1", "左吊燈顏色不同", 92, 74, 26, "color", "easy", (v, c) => `<line x1="92" y1="0" x2="92" y2="62" ${st(c, 0.8)}/><path d="M68,84 C68,54 116,54 116,84 Z" fill="${v === 0 ? c.c("#f7d05b", "white") : c.c("#ef7d88", "hatch")}" ${st(c, 0.85)}/>`),
      slot("lmp2", "右吊燈不見了", 508, 74, 26, "missing", "easy", (v, c) => v === 0 ? `<line x1="508" y1="0" x2="508" y2="62" ${st(c, 0.8)}/><path d="M484,84 C484,54 532,54 532,84 Z" fill="${c.c("#7ca9d8", "hatch")}" ${st(c, 0.85)}/>` : ""),
      slot("cl", "窗外雲朵數量不同", 238, 86, 26, "count", "easy", (v, c) => D.cloud(238, 86, 15, c.c("#fff", "white"), c) + (v === 1 ? D.cloud(356, 98, 13, c.c("#fff", "hatch"), c) : "")),
      slot("sun", "窗外太陽不見了", 362, 76, 22, "missing", "easy", (v, c) => v === 0 ? D.sun(362, 76, 13, c.c("#f7d05b", "white"), c, 7) : ""),
      slot("bd", "窗外小鳥方向反了", 238, 156, 22, "flip", "medium", (v, c) => D.bird(238, 156, 12, c.c("#ef7d88", "mid"), c, v === 0 ? 1 : -1)),
      slot("trW", "窗外樹形變松樹", 358, 166, 24, "shape", "medium", (v, c) => v === 0 ? D.tree(358, 168, 22, c.c("#64a668", "light"), c.c("#8c6239", "dark"), c) : D.pine(358, 178, 20, c.c("#4f8760", "hatch"), c.c("#8c6239", "dark"), c)),
      slot("sgL", "左牆掛畫內容不同", 92, 164, 28, "shape", "easy", (v, c) => `<rect x="64" y="138" width="56" height="52" rx="3" fill="${c.c("#fff", "white")}" ${st(c)}/>` + (v === 0 ? D.mug(92, 168, 11, c.c("#c89362", "hatch"), c, false) : D.heart(92, 166, 12, c.c("#ef7d88", "white"), c))),
      slot("sgR", "右牆時鐘時間不一樣", 508, 164, 28, "flip", "medium", (v, c) => D.clock(508, 164, 22, c.c("#e6c07b", "light"), c, v === 0 ? -90 : 30, v === 0 ? 0 : 180)),
      slot("mgL", "桌上拿鐵熱氣不見", 248, 234, 24, "missing", "medium", (v, c) => D.mug(248, 238, 14, c.c("#7ca9d8", "white"), c, v === 0)),
      slot("cc", "桌上杯子蛋糕換顏色", 302, 234, 24, "color", "easy", (v, c) => D.cupcake(302, 236, 18, v === 0 ? c.c("#f2a6b3", "white") : c.c("#77b887", "hatch"), c.c("#c89362", "mid"), c, true)),
      slot("fl", "桌右花瓶少一朵花", 362, 230, 22, "count", "medium", (v, c) => `<rect x="352" y="230" width="20" height="22" rx="3" fill="${c.c("#fff", "white")}" ${st(c, 0.8)}/>` + D.flower(356, 222, 8, c.c("#ef7d88", "white"), c.c("#f7d05b", "dark"), c) + (v === 0 ? D.flower(370, 220, 8, c.c("#f7d05b", "hatch"), c.c("#df4f4b", "dark"), c) : "")),
      slot("plL", "左下大盆栽葉數不同", 74, 294, 30, "count", "medium", (v, c) => D.potPlant(74, 296, 26, c.c("#c8724b", "mid"), c.c("#64a668", "light"), c, v === 0 ? 3 : 5)),
      slot("plR", "右下盆栽不見了", 528, 294, 28, "missing", "easy", (v, c) => v === 0 ? D.potPlant(528, 296, 26, c.c("#7ca9d8", "hatch"), c.c("#64a668", "light"), c, 4) : ""),
      slot("cat", "桌左椅子多一隻小貓", 156, 302, 26, "extra", "easy", (v, c) => v === 1 ? D.cat(156, 304, 20, c.c("#f2b67d", "light"), c) : ""),
      slot("bn", "桌右地板小熊睜眼/閉眼", 444, 306, 26, "expression", "medium", (v, c) => v === 0 ? D.bear(444, 308, 20, c.c("#c79362", "mid"), c) : D.bunny(444, 308, 20, c.c("#fffdf6", "white"), c)),
      slot("mu", "左牆上方多音符", 146, 62, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(146, 62, 12, c.c("#7ca9d8", "dark"), c) : ""),
      slot("ht", "右牆上方多愛心", 454, 62, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(454, 62, 10, c.c("#ef7d88", "hatch"), c) : ""),
      slot("st", "桌子左前多一顆星星", 216, 326, 20, "extra", "hard", (v, c) => v === 1 ? D.star(216, 326, 10, c.c("#f7d05b", "hatch"), c) : ""),
      slot("bk", "桌上桌腳旁多一本書", 376, 344, 22, "extra", "hard", (v, c) => v === 1 ? D.book(376, 344, 36, 12, c.c("#9c7ec4", "hatch"), c, true) : ""),
      slot("bf", "窗台左邊蝴蝶不見", 200, 198, 18, "missing", "hard", (v, c) => v === 0 ? D.butterfly(200, 198, 11, c.c("#f7d05b", "hatch"), c) : ""),
      slot("sp", "燈旁閃亮點", 132, 98, 16, "extra", "hard", (v, c) => v === 1 ? D.sparkle(132, 98, 10, c.c("#f7d05b", "hatch"), c) : ""),
      slot("gft", "左下地毯多一個禮物盒", 104, 352, 22, "extra", "hard", (v, c) => v === 1 ? D.gift(104, 352, 28, 22, c.c("#ef7d88", "hatch"), c.c("#fff", "white"), c, true) : ""),
      slot("msh", "右下角落多一朵小花", 488, 352, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(488, 352, 10, c.c("#f28fa2", "hatch"), c.c("#f7c948", "dark"), c) : ""),
      slot("ap", "右窗邊多一顆蘋果", 408, 198, 18, "extra", "hard", (v, c) => v === 1 ? `<circle cx="408" cy="196" r="10" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.75)}/>` : "")
    ]
  });

  /* 6. 客廳沙發・悠閒週末 */
  registerScene({
    id: "life-sofa",
    cat: "life",
    name: "客廳沙發・悠閒週末",
    sub: "沙發、抱枕與茶几",
    trivia: "家裡的客廳擺點綠色植栽與溫暖色系的抱枕，視覺上會讓人感到更放鬆安心。",
    chat: "假日待在家裡休息時，您最喜歡追劇、看書還是午睡一下？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="252" fill="${ctx.bg("#f3f0e8")}"/>
        <rect x="0" y="252" width="600" height="128" fill="${ctx.bg("#e2cfba")}"/>
        <!-- Sofa -->
        <rect x="136" y="176" width="328" height="82" rx="18" fill="${ctx.c("#7ca9d8", "light")}" ${st(ctx)}/>
        <rect x="122" y="218" width="356" height="58" rx="12" fill="${ctx.c("#6594c7", "mid")}" ${st(ctx)}/>
        <!-- Coffee table -->
        <rect x="206" y="294" width="188" height="18" rx="5" fill="${ctx.c("#c79b6f", "mid")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("p1", "牆左畫框內容不同", 184, 98, 28, "shape", "easy", (v, c) => `<rect x="154" y="68" width="60" height="60" rx="3" fill="${c.c("#fff", "white")}" ${st(c)}/>` + (v === 0 ? D.sun(184, 98, 12, c.c("#f7d05b", "white"), c, 6) : D.crescent(184, 98, 12, c.c("#f7d05b", "hatch"), c))),
      slot("p2", "牆中掛畫不見了", 300, 92, 28, "missing", "easy", (v, c) => v === 0 ? `<rect x="266" y="60" width="68" height="68" rx="3" fill="${c.c("#fff", "white")}" ${st(c)}/>` + D.heart(300, 94, 15, c.c("#ef7d88", "hatch"), c) : ""),
      slot("cl", "牆右時鐘時間不一樣", 416, 98, 28, "flip", "medium", (v, c) => D.clock(416, 98, 24, c.c("#e6c07b", "light"), c, v === 0 ? -90 : 30, v === 0 ? 0 : 120)),
      slot("lmp", "左上立燈顏色不同", 74, 178, 30, "color", "easy", (v, c) => `<line x1="74" y1="274" x2="74" y2="128" ${st(c, 1.1)}/><polygon points="48,136 100,136 88,98 60,98" fill="${v === 0 ? c.c("#f7d05b", "white") : c.c("#77b887", "hatch")}" ${st(c, 0.9)}/>`),
      slot("plR", "右側盆栽葉數不同", 532, 224, 30, "count", "medium", (v, c) => D.potPlant(532, 228, 28, c.c("#c8724b", "mid"), c.c("#64a668", "light"), c, v === 0 ? 3 : 5)),
      slot("pil1", "沙發左抱枕變色", 174, 214, 24, "color", "easy", (v, c) => `<rect x="154" y="196" width="40" height="36" rx="8" fill="${v === 0 ? c.c("#f7d05b", "white") : c.c("#ef7d88", "hatch")}" ${st(c, 0.85)}/>`),
      slot("pil2", "沙發右抱枕多一顆星", 426, 214, 24, "extra", "medium", (v, c) => `<rect x="406" y="196" width="40" height="36" rx="8" fill="${c.c("#f2a6b3", "light")}" ${st(c, 0.85)}/>` + (v === 1 ? D.star(426, 214, 9, c.c("#fff", "white"), c) : "")),
      slot("cat", "沙發中間小貓醒著/睡覺", 268, 214, 26, "expression", "easy", (v, c) => D.cat(268, 216, 20, c.c("#f2b67d", "light"), c, v === 0 ? "happy" : "sleep")),
      slot("bn", "沙發右中多一隻小兔", 352, 214, 26, "extra", "easy", (v, c) => v === 1 ? D.bunny(352, 216, 20, c.c("#fffdf6", "white"), c) : ""),
      slot("mug", "茶几馬克杯不見了", 242, 282, 20, "missing", "easy", (v, c) => v === 0 ? D.mug(242, 282, 11, c.c("#ef7d88", "hatch"), c, true) : ""),
      slot("cc", "茶几點心換成蘋果", 300, 282, 22, "shape", "medium", (v, c) => v === 0 ? D.cupcake(300, 284, 16, c.c("#fff", "white"), c.c("#c89362", "mid"), c, true) : `<circle cx="300" cy="284" r="11" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.8)}/>`),
      slot("vase", "茶几右花瓶變兩朵花", 358, 276, 22, "count", "medium", (v, c) => `<rect x="350" y="276" width="16" height="18" rx="3" fill="${c.c("#fff", "white")}" ${st(c, 0.75)}/>` + D.flower(358, 268, 8, c.c("#f28fa2", "white"), c.c("#f7d05b", "dark"), c) + (v === 1 ? D.flower(372, 272, 7, c.c("#7ca9d8", "hatch"), c.c("#f7d05b", "dark"), c) : "")),
      slot("bal", "左下地板多一顆毛線球", 118, 336, 22, "extra", "medium", (v, c) => v === 1 ? `<circle cx="118" cy="336" r="14" fill="${c.c("#ef7d88", "hatch")}" ${st(c, 0.85)}/>` : ""),
      slot("bk", "茶几下多兩本書", 300, 338, 26, "extra", "easy", (v, c) => v === 1 ? D.book(300, 342, 48, 12, c.c("#77b887", "white"), c, true) + D.book(300, 328, 42, 12, c.c("#f7d05b", "hatch"), c, true) : ""),
      slot("gft", "右下地板禮物盒不見", 482, 336, 26, "missing", "easy", (v, c) => v === 0 ? D.gift(482, 336, 36, 28, c.c("#9c7ec4", "hatch"), c.c("#f7d05b", "white"), c, true) : ""),
      slot("st1", "左上牆多一顆星星", 122, 62, 18, "extra", "hard", (v, c) => v === 1 ? D.star(122, 62, 10, c.c("#f7d05b", "hatch"), c) : ""),
      slot("ht1", "右上牆多一顆愛心", 482, 62, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(482, 62, 10, c.c("#ef7d88", "hatch"), c) : ""),
      slot("bnt", "上方彩旗顏色不同", 300, 24, 34, "count", "medium", (v, c) => D.bunting(140, 18, 460, 18, v === 0 ? 7 : 5, [c.c("#ef7d88", "hatch"), c.c("#f7d05b", "white"), c.c("#7ca9d8", "mid")], c)),
      slot("bf", "盆栽上多一隻蝴蝶", 522, 156, 20, "extra", "hard", (v, c) => v === 1 ? D.butterfly(522, 156, 12, c.c("#f7d05b", "hatch"), c) : ""),
      slot("mu", "立燈旁多音符", 122, 134, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(122, 134, 12, c.c("#7ca9d8", "dark"), c) : ""),
      slot("flL", "左下角多一朵小花", 46, 344, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(46, 344, 10, c.c("#f28fa2", "hatch"), c.c("#f7c948", "dark"), c) : ""),
      slot("flR", "右下角多一朵小花", 554, 344, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(554, 344, 10, c.c("#f7d05b", "hatch"), c.c("#df4f4b", "dark"), c) : ""),
      slot("br", "右中地毯多一隻小熊", 408, 336, 22, "extra", "medium", (v, c) => v === 1 ? D.bear(408, 338, 17, c.c("#c79362", "mid"), c) : ""),
      slot("sp", "沙發右上多閃亮星", 464, 162, 16, "extra", "hard", (v, c) => v === 1 ? D.sparkle(464, 162, 10, c.c("#f7d05b", "hatch"), c) : "")
    ]
  });

  /* 7. 菜市場・新鮮攤位 */
  registerScene({
    id: "life-market",
    cat: "life",
    name: "菜市場・新鮮攤位",
    sub: "水果籃、遮陽棚與花",
    trivia: "挑水果時可以順便聞香氣、看色澤，當季盛產的水果通常最香甜也最划算。",
    chat: "您最喜歡吃哪種水果？以前去菜市場最愛跟哪一位老闆聊天？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="220" fill="${ctx.bg("#e8f3fa")}"/>
        <rect x="0" y="220" width="600" height="160" fill="${ctx.bg("#e8dcc8")}"/>
        <!-- Awning -->
        <rect x="96" y="138" width="14" height="156" fill="${ctx.c("#8c6239", "dark")}"/>
        <rect x="490" y="138" width="14" height="156" fill="${ctx.c("#8c6239", "dark")}"/>
        <polygon points="74,138 526,138 504,92 96,92" fill="${ctx.c("#e6584f", "hatch-soft")}" ${st(ctx)}/>
        <rect x="108" y="232" width="384" height="72" rx="4" fill="${ctx.c("#d9b98c", "mid")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("sun", "左上太陽笑臉不見", 56, 48, 26, "expression", "easy", (v, c) => D.sun(56, 48, 17, c.c("#f7d05b", "white"), c, 7) + (v === 0 ? `<circle cx="50" cy="46" r="1.8" fill="${c.ink}"/><circle cx="62" cy="46" r="1.8" fill="${c.ink}"/>` + D.smile(56, 51, 5, "happy", c) : "")),
      slot("cl1", "天空雲朵不見了", 224, 48, 24, "missing", "easy", (v, c) => v === 0 ? D.cloud(224, 48, 15, c.c("#fff", "white"), c) : ""),
      slot("cl2", "右空多一朵雲", 436, 48, 24, "extra", "easy", (v, c) => v === 1 ? D.cloud(436, 48, 15, c.c("#fff", "hatch"), c) : ""),
      slot("bd", "天空小鳥方向反了", 326, 56, 22, "flip", "medium", (v, c) => D.bird(326, 56, 12, c.c("#7ca9d8", "mid"), c, v === 0 ? 1 : -1)),
      slot("sgn", "攤位招牌圖案不同", 300, 114, 28, "shape", "easy", (v, c) => `<rect x="242" y="100" width="116" height="28" rx="4" fill="${c.c("#fffdf6", "white")}" ${st(c, 0.85)}/>` + (v === 0 ? `<text x="300" y="119" text-anchor="middle" font-size="14" font-weight="700" fill="${c.ink}">鮮果屋</text>` : D.heart(300, 114, 9, c.c("#df4f4b", "hatch"), c))),
      slot("ap", "左籃蘋果從 2 顆變 3 顆", 168, 222, 28, "count", "easy", (v, c) => {
        let s = `<circle cx="156" cy="222" r="12" fill="${c.c("#df4f4b", "white")}" ${st(c, 0.75)}/><circle cx="180" cy="222" r="12" fill="${c.c("#df4f4b", "white")}" ${st(c, 0.75)}/>`;
        if (v === 1) s += `<circle cx="168" cy="206" r="11" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.75)}/>`;
        return s;
      }),
      slot("or", "中左籃橘子換顏色", 252, 222, 26, "color", "easy", (v, c) => `<circle cx="240" cy="222" r="12" fill="${v === 0 ? c.c("#f29d38", "white") : c.c("#77b887", "hatch")}" ${st(c, 0.75)}/><circle cx="264" cy="222" r="12" fill="${v === 0 ? c.c("#f29d38", "white") : c.c("#77b887", "hatch")}" ${st(c, 0.75)}/>`),
      slot("wm", "中間西瓜少一顆", 342, 218, 28, "missing", "easy", (v, c) => v === 0 ? `<circle cx="342" cy="218" r="20" fill="${c.c("#589660", "hatch")}" ${st(c, 0.9)}/><path d="M332,202 Q338,218 332,234" fill="none" ${st(c, 0.6)}/><path d="M352,202 Q346,218 352,234" fill="none" ${st(c, 0.6)}/>` : ""),
      slot("fl", "右籃花束數量不同", 436, 216, 28, "count", "medium", (v, c) => D.flower(424, 214, 11, c.c("#f28fa2", "white"), c.c("#f7d05b", "dark"), c) + (v === 0 ? D.flower(448, 210, 11, c.c("#f7d05b", "hatch"), c.c("#df4f4b", "dark"), c) : "")),
      slot("lnL", "左遮陽棚下多燈籠", 128, 166, 22, "extra", "medium", (v, c) => v === 1 ? D.lantern(128, 166, 13, c.c("#f7d05b", "hatch"), c, true) : ""),
      slot("lnR", "右遮陽棚下燈籠不見", 472, 166, 22, "missing", "medium", (v, c) => v === 0 ? D.lantern(472, 166, 13, c.c("#df4f4b", "hatch"), c, true) : ""),
      slot("bln", "右空多一顆氣球", 548, 118, 24, "extra", "easy", (v, c) => v === 1 ? D.balloon(548, 112, 16, c.c("#ef7d88", "hatch"), c, 40) : ""),
      slot("cat", "攤前左下小貓睡覺/清醒", 164, 336, 28, "expression", "medium", (v, c) => D.cat(164, 338, 22, c.c("#f2b67d", "light"), c, v === 0 ? "happy" : "sleep")),
      slot("bn", "攤前右下多一隻小兔", 438, 336, 26, "extra", "easy", (v, c) => v === 1 ? D.bunny(438, 338, 20, c.c("#fffdf6", "white"), c) : ""),
      slot("bsk", "攤前中間籃子不見", 300, 334, 28, "missing", "easy", (v, c) => v === 0 ? `<rect x="272" y="322" width="56" height="32" rx="5" fill="${c.c("#c89362", "mid")}" ${st(c, 0.85)}/><circle cx="288" cy="316" r="9" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.6)}/><circle cx="312" cy="316" r="9" fill="${c.c("#f29d38", "white")}" ${st(c, 0.6)}/>` : ""),
      slot("plL", "最左邊盆栽不見了", 46, 278, 26, "missing", "easy", (v, c) => v === 0 ? D.potPlant(46, 282, 22, c.c("#c8724b", "hatch"), c.c("#64a668", "light"), c, 4) : ""),
      slot("plR", "最右邊盆栽換顏色", 554, 278, 26, "color", "medium", (v, c) => D.potPlant(554, 282, 22, v === 0 ? c.c("#c8724b", "white") : c.c("#7ca9d8", "hatch"), c.c("#64a668", "light"), c, 3)),
      slot("bf", "左攤位旁多蝴蝶", 62, 184, 18, "extra", "hard", (v, c) => v === 1 ? D.butterfly(62, 184, 11, c.c("#f7d05b", "hatch"), c) : ""),
      slot("st1", "攤位前板星星變愛心", 224, 268, 20, "shape", "hard", (v, c) => v === 0 ? D.star(224, 268, 11, c.c("#f7d05b", "white"), c) : D.heart(224, 268, 11, c.c("#ef7d88", "hatch"), c)),
      slot("st2", "攤位前板右多一朵花", 376, 268, 20, "extra", "hard", (v, c) => v === 1 ? D.flower(376, 268, 11, c.c("#f28fa2", "hatch"), c.c("#f7d05b", "dark"), c) : ""),
      slot("sp", "攤位頂上閃亮星", 142, 74, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(142, 74, 10, c.c("#f7d05b", "hatch"), c) : ""),
      slot("msh", "左下角多蘑菇", 68, 344, 20, "extra", "hard", (v, c) => v === 1 ? D.mushroom(68, 344, 14, c.c("#d8564f", "hatch"), c, 3) : ""),
      slot("gft", "右下角多小提袋", 538, 342, 22, "extra", "hard", (v, c) => v === 1 ? D.gift(538, 342, 28, 24, c.c("#f7d05b", "hatch"), c.c("#df4f4b", "dark"), c, true) : ""),
      slot("mu", "遮陽棚中央多音符", 300, 168, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(300, 168, 12, c.c("#7ca9d8", "dark"), c) : "")
    ]
  });

  /* 8. 海邊度假・沙灘小屋 */
  registerScene({
    id: "life-beach",
    cat: "life",
    name: "海邊度假・沙灘小屋",
    sub: "海浪、陽傘與小船",
    trivia: "海邊吹海風、聽海浪聲能讓人感覺身心舒暢，很多人也會在沙灘上撿貝殼做紀念。",
    chat: "您喜歡去海邊還是去山上玩？去海邊一定要吃什麼冰或小吃？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="168" fill="${ctx.bg("#d8eef8")}"/>
        <rect x="0" y="168" width="600" height="86" fill="${ctx.bg("#76b6d8")}"/>
        <path d="M0,254 Q150,224 300,254 T600,248 L600,380 L0,380 Z" fill="${ctx.bg("#f4dfb3")}"/>
        <line x1="0" y1="168" x2="600" y2="168" ${st(ctx, 0.85)}/>
      `;
    },
    slots: [
      slot("sun", "太陽變大/變小", 514, 58, 32, "size", "easy", (v, c) => D.sun(514, 58, v === 0 ? 22 : 14, c.c("#f7d05b", "white"), c, 8)),
      slot("cl1", "左天空雲朵不見了", 118, 56, 28, "missing", "easy", (v, c) => v === 0 ? D.cloud(118, 56, 18, c.c("#fff", "white"), c) : ""),
      slot("cl2", "中天空多一朵雲", 300, 62, 26, "extra", "easy", (v, c) => v === 1 ? D.cloud(300, 62, 16, c.c("#fff", "hatch"), c) : ""),
      slot("bd", "海鷗方向反了", 412, 82, 22, "flip", "medium", (v, c) => D.bird(412, 82, 12, c.c("#fff", "white"), c, v === 0 ? 1 : -1)),
      slot("boat", "海面帆船換方向", 386, 186, 36, "flip", "easy", (v, c) => `<g transform="translate(386,186) scale(${v === 0 ? 1 : -1},1)"><path d="M-32,12 L32,12 L22,26 L-22,26 Z" fill="${c.c("#c8724b", "mid")}" ${st(c, 0.85)}/><line x1="0" y1="12" x2="0" y2="-32" ${st(c, 1.0)}/><polygon points="0,-30 28,6 0,6" fill="${c.c("#fffdf6", "white")}" ${st(c, 0.8)}/></g>`),
      slot("fsh", "海面左邊小魚跳出來", 122, 198, 24, "extra", "medium", (v, c) => v === 1 ? D.fish(122, 198, 15, c.c("#f29d38", "hatch"), c, 1) : ""),
      slot("umb", "沙灘大陽傘換顏色", 206, 256, 40, "color", "easy", (v, c) => `<line x1="206" y1="242" x2="206" y2="318" ${st(c, 1.2)}/><path d="M150,244 C150,192 262,192 262,244 Z" fill="${v === 0 ? c.c("#ef7d88", "white") : c.c("#7ca9d8", "hatch")}" ${st(c, 0.95)}/>`),
      slot("bal", "沙灘球不見了", 300, 316, 24, "missing", "easy", (v, c) => v === 0 ? `<circle cx="300" cy="316" r="18" fill="${c.c("#f7d05b", "white")}" ${st(c, 0.9)}/><path d="M282,316 Q300,300 318,316" fill="${c.c("#ef7d88", "hatch")}" ${st(c, 0.65)}/>` : ""),
      slot("sf", "海星顏色不同", 118, 326, 22, "color", "medium", (v, c) => D.star(118, 326, 15, v === 0 ? c.c("#f29d38", "white") : c.c("#ef7d88", "hatch"), c)),
      slot("sh1", "左沙地多一個貝殼", 62, 294, 20, "extra", "medium", (v, c) => v === 1 ? `<path d="M46,302 C46,280 78,280 78,302 Z" fill="${c.c("#f2c6c2", "hatch")}" ${st(c, 0.75)}/>` : ""),
      slot("bn", "陽傘下小熊出現/消失", 232, 304, 26, "missing", "easy", (v, c) => v === 0 ? D.bear(232, 306, 20, c.c("#c79362", "mid"), c) : ""),
      slot("pal", "右邊沙灘多一隻小貓", 472, 304, 26, "extra", "easy", (v, c) => v === 1 ? D.cat(472, 306, 20, c.c("#f2b67d", "light"), c) : ""),
      slot("cst", "沙堡旗幟方向不同", 392, 316, 30, "flip", "medium", (v, c) => `<rect x="366" y="302" width="52" height="32" fill="${c.c("#e6c07b", "light")}" ${st(c, 0.85)}/><line x1="392" y1="302" x2="392" y2="274" ${st(c, 0.9)}/>` + `<polygon points="392,274 ${v === 0 ? 412 : 372},282 392,290" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.7)}/>`),
      slot("ice", "右下多一隻小兔拿冰淇淋", 542, 326, 26, "extra", "easy", (v, c) => v === 1 ? `<polygon points="532,332 552,332 542,360" fill="${c.c("#d9a26b", "mid")}" ${st(c, 0.8)}/><circle cx="542" cy="322" r="12" fill="${c.c("#f2a6b3", "hatch")}" ${st(c, 0.8)}/>` : ""),
      slot("wav1", "左海浪少一道", 242, 202, 22, "count", "hard", (v, c) => `<path d="M216,198 Q232,190 248,198 T276,198" fill="none" ${st(c, 0.8)}/>` + (v === 0 ? `<path d="M216,210 Q232,202 248,210 T276,210" fill="none" ${st(c, 0.8)}/>` : "")),
      slot("wav2", "右海浪多一道", 516, 212, 22, "extra", "hard", (v, c) => `<path d="M492,208 Q508,200 524,208 T552,208" fill="none" ${st(c, 0.8)}/>` + (v === 1 ? `<path d="M492,220 Q508,212 524,220 T552,220" fill="none" ${st(c, 0.8)}/>` : "")),
      slot("fl1", "左下沙灘花朵不見", 56, 346, 18, "missing", "hard", (v, c) => v === 0 ? D.flower(56, 346, 10, c.c("#f28fa2", "white"), c.c("#f7d05b", "dark"), c) : ""),
      slot("fl2", "沙堡前多一顆愛心", 392, 352, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(392, 352, 9, c.c("#ef7d88", "hatch"), c) : ""),
      slot("ht", "天空左多一隻蝴蝶", 198, 118, 20, "extra", "hard", (v, c) => v === 1 ? D.butterfly(198, 118, 11, c.c("#f7d05b", "hatch"), c) : ""),
      slot("sp", "太陽旁多一顆閃亮星", 464, 112, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(464, 112, 10, c.c("#f7d05b", "hatch"), c) : ""),
      slot("bkt", "陽傘左邊多一個水桶", 156, 294, 20, "extra", "medium", (v, c) => v === 1 ? `<polygon points="144,282 168,282 164,306 148,306" fill="${c.c("#7ca9d8", "hatch")}" ${st(c, 0.8)}/>` : ""),
      slot("st", "沙灘中下多一顆五角海星", 292, 352, 18, "extra", "hard", (v, c) => v === 1 ? D.star(292, 352, 10, c.c("#ef7d88", "hatch"), c) : ""),
      slot("bl", "右邊海邊多一顆氣球", 542, 184, 22, "extra", "medium", (v, c) => v === 1 ? D.balloon(542, 178, 14, c.c("#ef7d88", "hatch"), c, 34) : ""),
      slot("sg2", "天空左邊多一隻飛鳥", 52, 124, 18, "extra", "hard", (v, c) => v === 1 ? D.bird(52, 124, 10, c.c("#fff", "white"), c, 1) : "")
    ]
  });

  /* 9. 教室上課・黑板角落 */
  registerScene({
    id: "life-school",
    cat: "life",
    name: "教室上課・黑板角落",
    sub: "黑板、課桌與時鐘",
    trivia: "黑板最早多半是深灰或黑色石板，後來為了保護眼睛，才改成柔和的深綠色。",
    chat: "學生時代最喜歡哪一堂課？有沒有忘不了的老師或同學？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="252" fill="${ctx.bg("#faf3e3")}"/>
        <rect x="0" y="252" width="600" height="128" fill="${ctx.bg("#e2cfba")}"/>
        <!-- Chalkboard -->
        <rect x="136" y="64" width="328" height="142" rx="4" fill="${ctx.c("#3e6b54", "dark")}" ${st(ctx, 1.2)}/>
        <rect x="128" y="206" width="344" height="12" rx="2" fill="${ctx.c("#b88c60", "mid")}" ${st(ctx)}/>
        <!-- Desk -->
        <rect x="180" y="276" width="240" height="22" rx="4" fill="${ctx.c("#d9b484", "mid")}" ${st(ctx)}/>
        <rect x="200" y="298" width="14" height="58" fill="${ctx.c("#9c724b", "dark")}"/>
        <rect x="386" y="298" width="14" height="58" fill="${ctx.c("#9c724b", "dark")}"/>
      `;
    },
    slots: [
      slot("cl", "牆上時鐘時間不一樣", 300, 32, 24, "flip", "easy", (v, c) => D.clock(300, 32, 20, c.c("#e6c07b", "light"), c, v === 0 ? -90 : 30, v === 0 ? 0 : 120)),
      slot("b1", "黑板左邊算式答案不同", 198, 118, 28, "shape", "easy", (v, c) => `<text x="198" y="124" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">${v === 0 ? "2+3=5" : "2+4=6"}</text>`),
      slot("b2", "黑板中間星星變愛心", 300, 128, 24, "shape", "easy", (v, c) => v === 0 ? D.star(300, 128, 16, c.c("#f7d05b", "white"), c) : D.heart(300, 128, 16, c.c("#ef7d88", "hatch"), c)),
      slot("b3", "黑板右邊太陽不見了", 402, 112, 24, "missing", "easy", (v, c) => v === 0 ? D.sun(402, 112, 12, c.c("#f7d05b", "white"), c, 6) : ""),
      slot("b4", "黑板右下多一朵花", 408, 174, 20, "extra", "medium", (v, c) => v === 1 ? D.flower(408, 174, 11, c.c("#f28fa2", "white"), c.c("#f7d05b", "dark"), c) : ""),
      slot("b5", "黑板左下雲朵不見了", 192, 172, 22, "missing", "medium", (v, c) => v === 0 ? D.cloud(192, 172, 14, c.c("#fff", "white"), c) : ""),
      slot("ch", "板擦顏色不同", 300, 200, 22, "color", "medium", (v, c) => `<rect x="282" y="192" width="36" height="14" rx="2" fill="${v === 0 ? c.c("#ef7d88", "white") : c.c("#7ca9d8", "hatch")}" ${st(c, 0.75)}/>`),
      slot("sgL", "左牆掛圖變色", 68, 124, 28, "color", "easy", (v, c) => `<rect x="42" y="96" width="52" height="58" rx="3" fill="${v === 0 ? c.c("#d8eef8", "white") : c.c("#f7d6e0", "hatch")}" ${st(c)}/>` + D.bird(68, 126, 12, c.c("#f29d38", "mid"), c, 1)),
      slot("sgR", "右牆獎狀不見了", 532, 124, 28, "missing", "easy", (v, c) => v === 0 ? `<rect x="506" y="96" width="52" height="58" rx="3" fill="${c.c("#fff", "white")}" ${st(c)}/>` + D.star(532, 124, 12, c.c("#f7d05b", "hatch"), c) : ""),
      slot("bk1", "課桌左邊書本數量不同", 232, 260, 26, "count", "easy", (v, c) => D.book(232, 268, 48, 12, c.c("#7ca9d8", "white"), c, true) + (v === 1 ? D.book(232, 254, 42, 12, c.c("#ef7d88", "hatch"), c, true) : "")),
      slot("ap", "課桌中間蘋果不見了", 300, 262, 20, "missing", "easy", (v, c) => v === 0 ? `<circle cx="300" cy="264" r="12" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.8)}/><line x1="300" y1="252" x2="303" y2="244" ${st(c, 0.8)}/>` : ""),
      slot("mug", "課桌右邊鉛筆筒顏色不同", 368, 258, 22, "color", "medium", (v, c) => D.mug(368, 262, 12, v === 0 ? c.c("#f7d05b", "white") : c.c("#77b887", "hatch"), c, false)),
      slot("plL", "左牆角盆栽葉數不同", 74, 238, 28, "count", "medium", (v, c) => D.potPlant(74, 240, 24, c.c("#c8724b", "mid"), c.c("#64a668", "light"), c, v === 0 ? 3 : 5)),
      slot("plR", "右牆角盆栽不見了", 528, 238, 28, "missing", "easy", (v, c) => v === 0 ? D.potPlant(528, 240, 24, c.c("#c8724b", "hatch"), c.c("#64a668", "light"), c, 4) : ""),
      slot("cat", "地板左邊多一隻貓咪", 136, 332, 26, "extra", "easy", (v, c) => v === 1 ? D.cat(136, 334, 20, c.c("#f2b67d", "light"), c) : ""),
      slot("bn", "地板右邊小熊眼睛閉著", 464, 332, 26, "expression", "medium", (v, c) => v === 0 ? D.bear(464, 334, 20, c.c("#c79362", "mid"), c) : D.bunny(464, 334, 20, c.c("#fffdf6", "white"), c)),
      slot("bnt", "黑板上緣左多彩旗", 174, 48, 24, "extra", "hard", (v, c) => v === 1 ? D.bunting(132, 42, 224, 42, 4, [c.c("#ef7d88", "hatch"), c.c("#f7d05b", "white")], c) : ""),
      slot("sp", "黑板上緣右多閃亮星", 426, 42, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(426, 42, 10, c.c("#f7d05b", "hatch"), c) : ""),
      slot("mu", "左牆上方多音符", 104, 52, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(104, 52, 12, c.c("#7ca9d8", "dark"), c) : ""),
      slot("ht", "右牆上方多愛心", 494, 52, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(494, 52, 10, c.c("#ef7d88", "hatch"), c) : ""),
      slot("bal", "桌下皮球不見了", 300, 342, 22, "missing", "medium", (v, c) => v === 0 ? `<circle cx="300" cy="342" r="14" fill="${c.c("#ef7d88", "hatch")}" ${st(c, 0.85)}/>` : ""),
      slot("flL", "左下角多一朵花", 56, 344, 18, "extra", "hard", (v, c) => v === 1 ? D.flower(56, 344, 10, c.c("#f28fa2", "hatch"), c.c("#f7d05b", "dark"), c) : ""),
      slot("flR", "右下角多一個禮物", 542, 342, 22, "extra", "medium", (v, c) => v === 1 ? D.gift(542, 342, 28, 22, c.c("#7ca9d8", "hatch"), c.c("#f7d05b", "white"), c, true) : ""),
      slot("bf", "黑板旁多一隻蝴蝶", 488, 186, 18, "extra", "hard", (v, c) => v === 1 ? D.butterfly(488, 186, 11, c.c("#f7d05b", "hatch"), c) : "")
    ]
  });

  /* 10. 陽台花園・植栽小角落 */
  registerScene({
    id: "life-garden",
    cat: "life",
    name: "陽台花園・植栽小角落",
    sub: "花架、灑水壺與小鳥",
    trivia: "種植薄荷、迷迭香或九層塔等香草植物，不只好看，平常煮菜或泡茶也能隨時摘來用。",
    chat: "您家陽台有種花或蔬菜嗎？最喜歡哪一種植物？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="202" fill="${ctx.bg("#dceef8")}"/>
        <rect x="0" y="202" width="600" height="178" fill="${ctx.bg("#e8d9c4")}"/>
        <!-- Railing -->
        <line x1="0" y1="156" x2="600" y2="156" ${st(ctx, 1.3)}/>
        <line x1="60" y1="156" x2="60" y2="212" ${st(ctx)}/>
        <line x1="180" y1="156" x2="180" y2="212" ${st(ctx)}/>
        <line x1="300" y1="156" x2="300" y2="212" ${st(ctx)}/>
        <line x1="420" y1="156" x2="420" y2="212" ${st(ctx)}/>
        <line x1="540" y1="156" x2="540" y2="212" ${st(ctx)}/>
        <!-- Plant stand -->
        <rect x="116" y="254" width="368" height="16" rx="3" fill="${ctx.c("#c79b6f", "mid")}" ${st(ctx)}/>
        <rect x="142" y="270" width="14" height="72" fill="${ctx.c("#9c724b", "dark")}"/>
        <rect x="444" y="270" width="14" height="72" fill="${ctx.c("#9c724b", "dark")}"/>
      `;
    },
    slots: [
      slot("sun", "左上太陽數量光線不同", 84, 58, 28, "count", "easy", (v, c) => D.sun(84, 58, 18, c.c("#f7d05b", "white"), c, v === 0 ? 8 : 5)),
      slot("cl1", "中間雲朵不見了", 268, 62, 26, "missing", "easy", (v, c) => v === 0 ? D.cloud(268, 62, 16, c.c("#fff", "white"), c) : ""),
      slot("cl2", "右空多一朵雲", 456, 56, 26, "extra", "easy", (v, c) => v === 1 ? D.cloud(456, 56, 16, c.c("#fff", "hatch"), c) : ""),
      slot("bd1", "欄杆左小鳥方向反了", 122, 142, 22, "flip", "easy", (v, c) => D.bird(122, 142, 12, c.c("#7ca9d8", "mid"), c, v === 0 ? 1 : -1)),
      slot("bd2", "欄杆右小鳥不見了", 482, 142, 22, "missing", "medium", (v, c) => v === 0 ? D.bird(482, 142, 12, c.c("#ef7d88", "hatch"), c, -1) : ""),
      slot("p1", "花架第 1 盆顏色不同", 162, 232, 28, "color", "easy", (v, c) => D.potPlant(162, 234, 24, v === 0 ? c.c("#c8724b", "white") : c.c("#7ca9d8", "hatch"), c.c("#64a668", "light"), c, 3)),
      slot("p2", "花架第 2 盆葉數不同", 252, 232, 28, "count", "medium", (v, c) => D.potPlant(252, 234, 24, c.c("#f7d05b", "light"), c.c("#64a668", "light"), c, v === 0 ? 3 : 5)),
      slot("p3", "花架第 3 盆變鬱金香", 348, 228, 28, "shape", "easy", (v, c) => v === 0 ? D.potPlant(348, 234, 24, c.c("#ef7d88", "white"), c.c("#64a668", "light"), c, 4) : D.tulip(348, 226, 20, c.c("#ef7d88", "hatch"), c)),
      slot("p4", "花架第 4 盆不見了", 438, 232, 28, "missing", "easy", (v, c) => v === 0 ? D.potPlant(438, 234, 24, c.c("#9c7ec4", "hatch"), c.c("#64a668", "light"), c, 4) : ""),
      slot("can", "左下灑水壺顏色不同", 82, 326, 28, "color", "easy", (v, c) => `<rect x="64" y="314" width="32" height="28" rx="4" fill="${v === 0 ? c.c("#7ca9d8", "white") : c.c("#ef7d88", "hatch")}" ${st(c, 0.85)}/><line x1="96" y1="324" x2="118" y2="308" ${st(c, 1.1)}/>`),
      slot("cat", "花架下左貓咪醒/睡", 232, 326, 26, "expression", "medium", (v, c) => D.cat(232, 328, 20, c.c("#f2b67d", "light"), c, v === 0 ? "happy" : "sleep")),
      slot("bn", "花架下右小兔出現", 368, 326, 26, "extra", "easy", (v, c) => v === 1 ? D.bunny(368, 328, 20, c.c("#fffdf6", "white"), c) : ""),
      slot("msh", "右下角落多蘑菇", 522, 336, 24, "extra", "medium", (v, c) => v === 1 ? D.mushroom(522, 336, 16, c.c("#d8564f", "hatch"), c, 3) : ""),
      slot("bf1", "左空中蝴蝶顏色不同", 184, 98, 20, "color", "medium", (v, c) => D.butterfly(184, 98, 12, v === 0 ? c.c("#f7d05b", "white") : c.c("#f28fa2", "hatch"), c)),
      slot("bf2", "花架上方多蝴蝶", 300, 174, 20, "extra", "medium", (v, c) => v === 1 ? D.butterfly(300, 174, 12, c.c("#7ca9d8", "hatch"), c) : ""),
      slot("fl1", "花架下方多一朵小花", 300, 344, 20, "extra", "hard", (v, c) => v === 1 ? D.flower(300, 344, 11, c.c("#f28fa2", "hatch"), c.c("#f7d05b", "dark"), c) : ""),
      slot("ht", "欄杆上多一顆愛心", 242, 144, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(242, 144, 9, c.c("#ef7d88", "hatch"), c) : ""),
      slot("st", "右天空多一顆星", 542, 68, 18, "extra", "hard", (v, c) => v === 1 ? D.star(542, 68, 11, c.c("#f7d05b", "hatch"), c) : ""),
      slot("sp", "花架左多閃亮點", 104, 232, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(104, 232, 10, c.c("#f7d05b", "hatch"), c) : ""),
      slot("ap", "右盆旁多一顆蘋果", 506, 252, 18, "extra", "hard", (v, c) => v === 1 ? `<circle cx="506" cy="252" r="11" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.8)}/>` : ""),
      slot("flL", "左欄杆旁鬱金香不見", 56, 212, 22, "missing", "medium", (v, c) => v === 0 ? D.tulip(56, 212, 15, c.c("#ef7d88", "hatch"), c) : ""),
      slot("bln", "右空多一顆氣球", 362, 74, 22, "extra", "easy", (v, c) => v === 1 ? D.balloon(362, 68, 15, c.c("#ef7d88", "hatch"), c, 36) : ""),
      slot("lf", "左下地面多落葉", 142, 352, 18, "extra", "hard", (v, c) => v === 1 ? D.leaf(142, 356, 12, -32, c.c("#f29d38", "hatch"), c) : ""),
      slot("mu", "左鳥旁多一個音符", 156, 118, 16, "extra", "hard", (v, c) => v === 1 ? D.musicNote(156, 118, 11, c.c("#7ca9d8", "dark"), c) : "")
    ]
  });
})();
