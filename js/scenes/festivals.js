/* 節慶主題：10 個原創場景，每個場景內含 24 個不重疊的差異槽位 */
(function () {
  "use strict";
  const { registerScene, slot, draw: D } = window.STD;
  const st = D.st;

  /* 1. 新年・客廳圍爐 */
  registerScene({
    id: "fest-newyear",
    cat: "fest",
    name: "新年・客廳圍爐",
    sub: "紅燈籠與春聯",
    trivia: "貼春聯時把「福」字倒過來貼，取諧音「福到了」，象徵好運來到家裡。",
    chat: "您家過年必吃哪一道年菜？以前有沒有守歲或領紅包的趣事？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="270" fill="${ctx.bg("#fdf3e1")}"/>
        <rect x="0" y="270" width="600" height="110" fill="${ctx.bg("#e8d3b3")}"/>
        <line x1="0" y1="270" x2="600" y2="270" ${st(ctx, 1.0)}/>
        <rect x="210" y="54" width="180" height="128" rx="4" fill="${ctx.c("#cfe4f2", "light")}" ${st(ctx)}/>
        <line x1="300" y1="54" x2="300" y2="182" ${st(ctx, 0.9)}/>
        <line x1="210" y1="118" x2="390" y2="118" ${st(ctx, 0.9)}/>
        <path d="M168,288 C168,255 432,255 432,288 L432,340 L168,340 Z" fill="${ctx.c("#e7c49a", "mid")}" ${st(ctx)}/>
        <ellipse cx="300" cy="276" rx="145" ry="28" fill="${ctx.c("#d8564f", "hatch-soft")}" ${st(ctx)}/>
        <rect x="46" y="74" width="38" height="112" rx="2" fill="${ctx.c("#d8564f", "hatch-soft")}" ${st(ctx, 0.9)}/>
        <rect x="516" y="74" width="38" height="112" rx="2" fill="${ctx.c("#d8564f", "hatch-soft")}" ${st(ctx, 0.9)}/>
        <text x="65" y="106" text-anchor="middle" font-size="20" font-family="LXGW WenKai TC, serif" fill="${ctx.c("#2b1c12", "dark")}">新</text>
        <text x="65" y="136" text-anchor="middle" font-size="20" font-family="LXGW WenKai TC, serif" fill="${ctx.c("#2b1c12", "dark")}">春</text>
        <text x="65" y="166" text-anchor="middle" font-size="20" font-family="LXGW WenKai TC, serif" fill="${ctx.c("#2b1c12", "dark")}">吉</text>
        <text x="535" y="106" text-anchor="middle" font-size="20" font-family="LXGW WenKai TC, serif" fill="${ctx.c("#2b1c12", "dark")}">如</text>
        <text x="535" y="136" text-anchor="middle" font-size="20" font-family="LXGW WenKai TC, serif" fill="${ctx.c("#2b1c12", "dark")}">意</text>
        <text x="535" y="166" text-anchor="middle" font-size="20" font-family="LXGW WenKai TC, serif" fill="${ctx.c("#2b1c12", "dark")}">福</text>
      `;
    },
    slots: [
      slot("l1", "左上紅燈籠流蘇不見了", 136, 62, 34, "missing", "easy", (v, c) => D.lantern(136, 52, 22, c.c("#df4f4b", "hatch"), c, v === 0)),
      slot("l2", "右上燈籠顏色變了", 464, 62, 34, "color", "easy", (v, c) => D.lantern(464, 52, 22, v === 0 ? c.c("#df4f4b", "white") : c.c("#f0b840", "hatch"), c, true)),
      slot("fu", "窗上春聯方框多一顆星", 300, 32, 26, "missing", "medium", (v, c) => {
        const out = `<g transform="translate(300,28) rotate(45)"><rect x="-15" y="-15" width="30" height="30" fill="${c.c("#d8564f", "hatch-soft")}" ${st(c, 0.85)}/></g><text x="300" y="35" text-anchor="middle" font-size="16" font-weight="700" fill="${c.c("#f7d66b", "white")}">福</text>`;
        return out + (v === 1 ? D.star(332, 26, 7, c.c("#f7d66b", "dark"), c) : "");
      }),
      slot("cl", "牆上時鐘時間不一樣", 142, 138, 28, "flip", "medium", (v, c) => D.clock(142, 138, 22, c.c("#e6c07b", "light"), c, v === 0 ? -90 : -150, v === 0 ? 0 : 90)),
      slot("ws1", "窗外左邊多一朵雲", 252, 86, 26, "extra", "easy", (v, c) => v === 1 ? D.cloud(252, 86, 15, c.c("#fffdf6", "white"), c) : ""),
      slot("ws2", "窗外月亮換成太陽", 346, 86, 26, "shape", "easy", (v, c) => v === 0 ? D.crescent(346, 86, 14, c.c("#f6cf59", "hatch"), c) : D.sun(346, 86, 10, c.c("#f6cf59", "white"), c, 6)),
      slot("wb", "窗外飛過的小鳥方向反了", 258, 150, 24, "flip", "hard", (v, c) => D.bird(258, 150, 12, c.c("#5b8ac2", "mid"), c, v === 0 ? 1 : -1)),
      slot("wf", "窗台小花多一朵", 348, 166, 26, "count", "medium", (v, c) => D.flower(336, 164, 9, c.c("#f28fa2", "white"), c.c("#f7c948", "dark"), c) + (v === 1 ? D.flower(362, 164, 9, c.c("#f28fa2", "hatch"), c.c("#f7c948", "dark"), c) : "")),
      slot("fc", "右邊鞭炮少一節", 464, 156, 28, "count", "medium", (v, c) => {
        let s = `<line x1="464" y1="112" x2="464" y2="128" ${st(c, 0.8)}/>`;
        const n = v === 0 ? 4 : 3;
        for (let i = 0; i < n; i++) s += `<rect x="${i % 2 === 0 ? 446 : 464}" y="${128 + i * 14}" width="18" height="10" rx="2" fill="${c.c("#e0534f", "hatch")}" ${st(c, 0.7)}/>`;
        return s;
      }),
      slot("pot", "桌上火鍋冒熱氣變少", 300, 244, 34, "missing", "medium", (v, c) => {
        let s = `<ellipse cx="300" cy="264" rx="44" ry="18" fill="${c.c("#e6a23c", "mid")}" ${st(c)}/><ellipse cx="300" cy="256" rx="38" ry="12" fill="${c.c("#f4d08c", "white")}" ${st(c, 0.75)}/>`;
        s += `<circle cx="288" cy="255" r="5" fill="${c.c("#d9534f", "dark")}" ${st(c, 0.5)}/><circle cx="312" cy="257" r="5" fill="${c.c("#68a86b", "hatch")}" ${st(c, 0.5)}/>`;
        s += `<path d="M286,238 Q280,224 290,212" fill="none" ${st(c, 0.75)}/>`;
        if (v === 0) s += `<path d="M312,238 Q306,224 316,212" fill="none" ${st(c, 0.75)}/>`;
        return s;
      }),
      slot("fish", "桌上的魚方向反了", 216, 274, 30, "flip", "easy", (v, c) => `<ellipse cx="216" cy="280" rx="30" ry="11" fill="${c.c("#fffdf6", "white")}" ${st(c, 0.8)}/>` + D.fish(216, 275, 16, c.c("#e88e5a", "hatch"), c, v === 0 ? 1 : -1)),
      slot("org", "橘子盤從兩顆變三顆", 386, 274, 30, "count", "easy", (v, c) => {
        let s = `<ellipse cx="386" cy="284" rx="28" ry="10" fill="${c.c("#fffdf6", "white")}" ${st(c, 0.8)}/>`;
        s += `<circle cx="375" cy="276" r="10" fill="${c.c("#f29d38", "mid")}" ${st(c, 0.8)}/>`;
        s += `<circle cx="397" cy="276" r="10" fill="${c.c("#f29d38", "mid")}" ${st(c, 0.8)}/>`;
        if (v === 1) s += `<circle cx="386" cy="262" r="9" fill="${c.c("#f29d38", "hatch")}" ${st(c, 0.8)}/>`;
        return s;
      }),
      slot("ing1", "左下桌角元寶不見了", 112, 290, 26, "missing", "easy", (v, c) => v === 0 ? `<path d="M88,292 C88,274 136,274 136,292 L126,304 L98,304 Z" fill="${c.c("#f4c44e", "hatch")}" ${st(c, 0.85)}/><ellipse cx="112" cy="278" rx="12" ry="7" fill="${c.c("#fae187", "white")}" ${st(c, 0.75)}/>` : ""),
      slot("env", "桌下紅包袋多一個", 488, 302, 28, "count", "easy", (v, c) => {
        let s = `<rect x="466" y="286" width="24" height="34" rx="2" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.85)}/><circle cx="478" cy="298" r="5" fill="${c.c("#f4c44e", "white")}" ${st(c, 0.6)}/>`;
        if (v === 1) s += `<rect x="494" y="292" width="22" height="30" rx="2" transform="rotate(14 505 307)" fill="${c.c("#df4f4b", "white")}" ${st(c, 0.85)}/><circle cx="505" cy="303" r="4" fill="${c.c("#f4c44e", "dark")}"/>`;
        return s;
      }),
      slot("plL", "左邊金桔盆栽葉子數量不同", 118, 224, 30, "count", "medium", (v, c) => D.potPlant(118, 226, 26, c.c("#c8724b", "mid"), c.c("#64a668", "light"), c, v === 0 ? 3 : 5)),
      slot("plR", "右邊盆栽換顏色", 484, 224, 30, "color", "medium", (v, c) => D.potPlant(484, 226, 26, v === 0 ? c.c("#c8724b", "white") : c.c("#4c74a8", "hatch"), c.c("#64a668", "light"), c, 4)),
      slot("cat", "地毯上的小貓睜眼/閉眼", 148, 336, 28, "expression", "medium", (v, c) => D.cat(148, 338, 22, c.c("#e6a866", "light"), c, v === 0 ? "happy" : "sleep")),
      slot("gift", "右下角禮物盒蝴蝶結不見了", 422, 344, 28, "missing", "medium", (v, c) => D.gift(422, 344, 34, 26, c.c("#78a2d4", "light"), c.c("#f2c14e", "dark"), c, v === 0)),
      slot("starL", "左上角星星不見了", 32, 34, 20, "missing", "hard", (v, c) => v === 0 ? D.star(32, 34, 11, c.c("#f2c14e", "hatch"), c) : ""),
      slot("starR", "右上角多一顆愛心", 568, 34, 20, "extra", "hard", (v, c) => v === 1 ? D.heart(568, 34, 11, c.c("#df646b", "hatch"), c) : ""),
      slot("cupL", "左邊茶杯冒煙/沒冒煙", 252, 302, 22, "missing", "hard", (v, c) => D.mug(252, 306, 10, c.c("#f6d97a", "white"), c, v === 0)),
      slot("cupR", "右邊茶杯換顏色", 348, 302, 22, "color", "hard", (v, c) => D.mug(348, 306, 10, v === 0 ? c.c("#f6d97a", "white") : c.c("#87b4d9", "hatch"), c, false)),
      slot("rug", "地毯花紋不同", 300, 356, 30, "shape", "hard", (v, c) => v === 0 ? D.star(300, 356, 11, c.c("#f4c44e", "hatch"), c) : D.flower(300, 356, 11, c.c("#f28fa2", "white"), c.c("#f4c44e", "dark"), c)),
      slot("st1", "門邊地板多一顆糖果", 64, 342, 24, "extra", "medium", (v, c) => v === 1 ? `<g transform="translate(64,342) rotate(-18)"><polygon points="-20,-6 -10,0 -20,6" fill="${c.c("#e6858a", "hatch")}" ${st(c, 0.7)}/><polygon points="20,-6 10,0 20,6" fill="${c.c("#e6858a", "hatch")}" ${st(c, 0.7)}/><ellipse cx="0" cy="0" rx="11" ry="8" fill="${c.c("#f6cf59", "white")}" ${st(c, 0.75)}/></g>` : "")
    ]
  });

  /* 2. 元宵・提燈夜遊 */
  registerScene({
    id: "fest-lantern",
    cat: "fest",
    name: "元宵・提燈夜遊",
    sub: "滿天燈籠與夜空",
    trivia: "元宵節又稱「小過年」，傳統上除了提燈籠、猜燈謎，還會吃象徵團圓的湯圓。",
    chat: "小時候提過哪一種造型的燈籠？最喜歡甜的還是鹹的湯圓？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="250" fill="${ctx.bg("#36456c")}"/>
        <rect x="0" y="250" width="600" height="130" fill="${ctx.bg("#cbbca4")}"/>
        <path d="M0,250 Q150,230 300,250 T600,250 L600,268 L0,268 Z" fill="${ctx.bg("#7a8c72")}"/>
        <line x1="0" y1="268" x2="600" y2="268" ${st(ctx)}/>
        <path d="M0,78 Q300,130 600,78" fill="none" ${st(ctx, 1.0)}/>
        <rect x="44" y="196" width="90" height="72" fill="${ctx.c("#e6cfa8", "light")}" ${st(ctx)}/>
        <polygon points="32,196 89,154 146,196" fill="${ctx.c("#8d524c", "hatch-soft")}" ${st(ctx)}/>
        <rect x="466" y="196" width="90" height="72" fill="${ctx.c("#e6cfa8", "light")}" ${st(ctx)}/>
        <polygon points="454,196 511,154 568,196" fill="${ctx.c("#8d524c", "hatch-soft")}" ${st(ctx)}/>
        <rect x="200" y="294" width="200" height="60" rx="12" fill="${ctx.c("#d9b98c", "light")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("moon", "天空月亮變彎/變圓", 516, 48, 30, "shape", "easy", (v, c) => v === 0 ? `<circle cx="516" cy="48" r="22" fill="${c.c("#f8df81", "white")}" ${st(c)}/>` : D.crescent(516, 48, 22, c.c("#f8df81", "hatch"), c)),
      slot("st1", "左上星星少一顆", 74, 42, 24, "count", "easy", (v, c) => D.star(62, 36, 9, c.c("#fae187", "white"), c) + (v === 0 ? D.star(90, 50, 7, c.c("#fae187", "hatch"), c) : "")),
      slot("st2", "天空中間星星變閃電亮點", 302, 42, 24, "shape", "medium", (v, c) => v === 0 ? D.star(302, 42, 11, c.c("#fae187", "white"), c) : D.sparkle(302, 42, 13, c.c("#fae187", "hatch"), c)),
      slot("cl1", "左邊雲朵不見了", 180, 48, 28, "missing", "easy", (v, c) => v === 0 ? D.cloud(180, 48, 17, c.c("#dde6f2", "white"), c) : ""),
      slot("cl2", "右邊雲朵多一朵", 412, 48, 28, "extra", "easy", (v, c) => v === 1 ? D.cloud(412, 48, 17, c.c("#dde6f2", "hatch"), c) : ""),
      slot("ln1", "第 1 個燈籠顏色不同", 112, 106, 28, "color", "easy", (v, c) => D.lantern(112, 112, 18, v === 0 ? c.c("#e6584f", "white") : c.c("#f2b63d", "hatch"), c, true)),
      slot("ln2", "第 2 個燈籠流蘇不見了", 206, 122, 28, "missing", "medium", (v, c) => D.lantern(206, 118, 18, c.c("#f08c4b", "light"), c, v === 0)),
      slot("ln3", "中間燈籠不見了", 300, 126, 28, "missing", "easy", (v, c) => v === 0 ? D.lantern(300, 124, 20, c.c("#df4f4b", "hatch"), c, true) : ""),
      slot("ln4", "第 4 個燈籠變小/變大", 394, 122, 28, "size", "medium", (v, c) => D.lantern(394, 118, v === 0 ? 19 : 13, c.c("#7ca9d8", "mid"), c, true)),
      slot("ln5", "第 5 個燈籠顏色不同", 488, 106, 28, "color", "easy", (v, c) => D.lantern(488, 112, 18, v === 0 ? c.c("#f2b63d", "white") : c.c("#8a6db5", "hatch"), c, true)),
      slot("winL", "左邊屋子窗戶亮/暗", 89, 232, 26, "color", "medium", (v, c) => `<rect x="70" y="216" width="38" height="30" rx="2" fill="${v === 0 ? c.c("#fae187", "white") : c.c("#5d687d", "hatch")}" ${st(c, 0.85)}/><line x1="89" y1="216" x2="89" y2="246" ${st(c, 0.65)}/>`),
      slot("winR", "右邊屋子窗戶變圓形", 511, 232, 26, "shape", "medium", (v, c) => v === 0 ? `<rect x="492" y="216" width="38" height="30" rx="2" fill="${c.c("#fae187", "white")}" ${st(c, 0.85)}/>` : `<circle cx="511" cy="231" r="16" fill="${c.c("#fae187", "hatch")}" ${st(c, 0.85)}/>`),
      slot("skyL", "左下角屋旁多一棵樹", 22, 232, 22, "extra", "medium", (v, c) => v === 1 ? D.pine(22, 240, 20, c.c("#4f8760", "hatch"), c.c("#7a553d", "dark"), c) : ""),
      slot("skyR", "右邊屋旁貓頭鷹方向不同", 574, 234, 22, "flip", "hard", (v, c) => D.bird(574, 234, 12, c.c("#9f86c0", "mid"), c, v === 0 ? -1 : 1)),
      slot("sl1", "中間天燈多一盞", 252, 204, 26, "extra", "easy", (v, c) => v === 1 ? `<path d="M238,200 L244,182 L260,182 L266,200 L260,214 L244,214 Z" fill="${c.c("#f6c56f", "white")}" ${st(c, 0.8)}/>` : ""),
      slot("sl2", "右中天燈顏色不同", 352, 204, 26, "color", "medium", (v, c) => `<path d="M336,200 L343,180 L361,180 L368,200 L361,216 L343,216 Z" fill="${v === 0 ? c.c("#f08d6c", "white") : c.c("#f6cf59", "hatch")}" ${st(c, 0.8)}/>`),
      slot("bun", "小兔子舉著氣球不見了", 180, 286, 30, "missing", "easy", (v, c) => D.bunny(172, 308, 22, c.c("#fffdf6", "white"), c) + (v === 0 ? D.balloon(198, 266, 12, c.c("#ef7d88", "hatch"), c, 24) : "")),
      slot("bear", "小熊提的燈籠換形狀", 424, 308, 30, "shape", "medium", (v, c) => D.bear(430, 310, 22, c.c("#c79362", "mid"), c) + (v === 0 ? `<circle cx="400" cy="306" r="10" fill="${c.c("#f2b63d", "white")}" ${st(c, 0.75)}/>` : D.star(400, 306, 12, c.c("#e6584f", "hatch"), c))),
      slot("bowl", "桌上湯圓從 3 顆變 5 顆", 300, 322, 32, "count", "easy", (v, c) => {
        let s = `<circle cx="284" cy="316" r="8" fill="#fff" ${st(c, 0.7)}/><circle cx="300" cy="314" r="8" fill="${c.c("#f4a4b0", "hatch")}" ${st(c, 0.7)}/><circle cx="316" cy="316" r="8" fill="#fff" ${st(c, 0.7)}/>`;
        if (v === 1) s += `<circle cx="292" cy="304" r="7" fill="${c.c("#f4a4b0", "hatch")}" ${st(c, 0.7)}/><circle cx="308" cy="304" r="7" fill="#fff" ${st(c, 0.7)}/>`;
        s += `<path d="M266,318 C266,346 334,346 334,318 Z" fill="${c.c("#7ca9d8", "mid")}" ${st(c)}/>`;
        return s;
      }),
      slot("spL", "左邊湯匙不見了", 242, 328, 22, "missing", "hard", (v, c) => v === 0 ? `<ellipse cx="238" cy="322" rx="9" ry="5" fill="${c.c("#fff", "white")}" ${st(c, 0.75)}/><line x1="246" y1="322" x2="262" y2="334" ${st(c, 0.9)}/>` : ""),
      slot("flL", "左下角花朵顏色不同", 72, 336, 26, "color", "medium", (v, c) => D.flower(72, 336, 13, v === 0 ? c.c("#f28fa2", "white") : c.c("#87b4d9", "hatch"), c.c("#f7c948", "dark"), c)),
      slot("flR", "右下角多一朵花", 532, 336, 26, "extra", "easy", (v, c) => D.flower(520, 338, 12, c.c("#f7c948", "white"), c.c("#e67f58", "dark"), c) + (v === 1 ? D.flower(548, 332, 10, c.c("#f28fa2", "hatch"), c.c("#f7c948", "dark"), c) : "")),
      slot("cat", "左下角石階多一隻貓咪", 118, 344, 24, "extra", "hard", (v, c) => v === 1 ? D.cat(118, 344, 15, c.c("#64697a", "dark"), c) : ""),
      slot("ht", "桌前愛心圖案變星星", 300, 356, 22, "shape", "hard", (v, c) => v === 0 ? D.heart(300, 356, 10, c.c("#df646b", "hatch"), c) : D.star(300, 356, 10, c.c("#f2c14e", "white"), c))
    ]
  });

  /* 3. 端午・龍舟河畔 */
  registerScene({
    id: "fest-dragon",
    cat: "fest",
    name: "端午・龍舟河畔",
    sub: "龍舟、粽子與楊柳",
    trivia: "端午節有划龍舟、吃粽子、掛艾草與立蛋的習俗，據說正午成功立蛋會有一整年的好運。",
    chat: "您喜歡吃北部粽還是南部粽？以前看過划龍舟比賽嗎？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="215" fill="${ctx.bg("#dceef8")}"/>
        <path d="M0,215 Q120,165 260,205 T600,190 L600,235 L0,235 Z" fill="${ctx.bg("#b7d9a8")}"/>
        <rect x="0" y="235" width="600" height="145" fill="${ctx.bg("#8ec3e0")}"/>
        <line x1="0" y1="235" x2="600" y2="235" ${st(ctx)}/>
        <!-- Dragon boat hull -->
        <path d="M126,282 C170,322 420,322 472,276 L458,248 C410,278 190,278 142,248 Z" fill="${ctx.c("#d8564f", "hatch-soft")}" ${st(ctx, 1.1)}/>
        <path d="M138,248 L120,212 Q108,196 130,200 Q146,204 148,228 Z" fill="${ctx.c("#58a36c", "mid")}" ${st(ctx)}/>
        <path d="M460,248 L480,206 Q492,202 490,224 L472,258 Z" fill="${ctx.c("#58a36c", "mid")}" ${st(ctx)}/>
        <!-- Rowers -->
        <circle cx="220" cy="242" r="10" fill="${ctx.c("#f8d7b8", "white")}" ${st(ctx, 0.8)}/>
        <circle cx="275" cy="242" r="10" fill="${ctx.c("#f8d7b8", "white")}" ${st(ctx, 0.8)}/>
        <circle cx="330" cy="242" r="10" fill="${ctx.c("#f8d7b8", "white")}" ${st(ctx, 0.8)}/>
        <circle cx="385" cy="242" r="10" fill="${ctx.c("#f8d7b8", "white")}" ${st(ctx, 0.8)}/>
      `;
    },
    slots: [
      slot("sun", "左上太陽笑臉不見了", 68, 56, 30, "expression", "easy", (v, c) => D.sun(68, 56, 20, c.c("#f7d05b", "white"), c, 8) + (v === 0 ? `<circle cx="61" cy="53" r="2.2" fill="${c.ink}"/><circle cx="75" cy="53" r="2.2" fill="${c.ink}"/>` + D.smile(68, 59, 6, "happy", c) : "")),
      slot("cl1", "天空左邊雲朵不見了", 184, 58, 28, "missing", "easy", (v, c) => v === 0 ? D.cloud(184, 58, 17, c.c("#fffdf8", "white"), c) : ""),
      slot("cl2", "天空中間多一朵雲", 316, 48, 28, "extra", "easy", (v, c) => v === 1 ? D.cloud(316, 48, 17, c.c("#fffdf8", "hatch"), c) : ""),
      slot("bd1", "右邊飛鳥方向反了", 440, 56, 24, "flip", "medium", (v, c) => D.bird(440, 56, 13, c.c("#f29d4b", "mid"), c, v === 0 ? -1 : 1)),
      slot("bd2", "右上角多一隻蝴蝶", 534, 62, 24, "extra", "medium", (v, c) => v === 1 ? D.butterfly(534, 62, 13, c.c("#f28fa2", "hatch"), c) : ""),
      slot("flg1", "左岸彩旗少一面", 88, 132, 28, "count", "medium", (v, c) => D.bunting(32, 128, 140, 128, v === 0 ? 4 : 3, [c.c("#e6584f", "hatch"), c.c("#f4c44e", "white"), c.c("#64a668", "mid")], c)),
      slot("trL", "左邊山坡樹形不同", 48, 186, 28, "shape", "easy", (v, c) => v === 0 ? D.tree(48, 188, 24, c.c("#68a86b", "light"), c.c("#8c6239", "dark"), c) : D.pine(48, 198, 22, c.c("#4d8a5b", "hatch"), c.c("#8c6239", "dark"), c)),
      slot("trR", "右岸樹木不見了", 548, 186, 28, "missing", "easy", (v, c) => v === 0 ? D.tree(548, 188, 26, c.c("#68a86b", "light"), c.c("#8c6239", "dark"), c) : ""),
      slot("flM", "遠山多一朵小花", 268, 184, 20, "extra", "hard", (v, c) => v === 1 ? D.flower(268, 184, 9, c.c("#f28fa2", "hatch"), c.c("#f7c948", "white"), c) : ""),
      slot("drE", "龍頭眼睛變閉眼", 128, 214, 18, "expression", "hard", (v, c) => v === 0 ? `<circle cx="128" cy="212" r="4" fill="#fff" ${st(c, 0.5)}/><circle cx="129" cy="212" r="2" fill="${c.ink}"/>` : `<line x1="123" y1="212" x2="133" y2="212" ${st(c, 0.9)}/>`),
      slot("r1", "第 1 位選手帽子變色", 220, 228, 18, "color", "medium", (v, c) => `<path d="M209,237 C210,224 230,224 231,237 Z" fill="${v === 0 ? c.c("#e6584f", "white") : c.c("#4a82c4", "hatch")}" ${st(c, 0.7)}/>`),
      slot("r2", "第 2 位選手頭巾不見了", 275, 228, 18, "missing", "hard", (v, c) => v === 0 ? `<rect x="265" y="232" width="20" height="5" rx="2" fill="${c.c("#f2c14e", "hatch")}" ${st(c, 0.6)}/>` : ""),
      slot("r3", "第 3 位選手帽飾多一顆球", 330, 228, 18, "extra", "hard", (v, c) => v === 1 ? `<circle cx="330" cy="226" r="5" fill="${c.c("#e6584f", "hatch")}" ${st(c, 0.6)}/>` : ""),
      slot("r4", "第 4 位選手舉起小旗子", 385, 218, 22, "extra", "medium", (v, c) => v === 1 ? `<line x1="396" y1="242" x2="396" y2="204" ${st(c, 0.8)}/><polygon points="396,204 416,210 396,216" fill="${c.c("#f4c44e", "hatch")}" ${st(c, 0.7)}/>` : ""),
      slot("tFlg", "船尾旗幟方向不同", 486, 178, 26, "flip", "easy", (v, c) => `<line x1="484" y1="208" x2="484" y2="160" ${st(c, 0.9)}/>` + (v === 0 ? `<polygon points="484,160 518,172 484,184" fill="${c.c("#f4c44e", "white")}" ${st(c, 0.8)}/>` : `<polygon points="484,160 450,172 484,184" fill="${c.c("#f4c44e", "hatch")}" ${st(c, 0.8)}/>`)),
      slot("pad1", "左邊水波少一道", 82, 294, 24, "count", "hard", (v, c) => `<path d="M56,288 Q70,280 84,288 T112,288" fill="none" ${st(c, 0.75)}/>` + (v === 0 ? `<path d="M56,302 Q70,294 84,302 T112,302" fill="none" ${st(c, 0.75)}/>` : "")),
      slot("sc", "船身鱗片圖案數量不同", 300, 292, 34, "count", "medium", (v, c) => {
        const xs = v === 0 ? [220, 260, 300, 340, 380] : [240, 300, 360];
        return xs.map((x) => `<circle cx="${x}" cy="292" r="9" fill="${c.c("#f6cf59", "white")}" ${st(c, 0.7)}/>`).join("");
      }),
      slot("fsh1", "左下角小魚方向反了", 130, 344, 26, "flip", "easy", (v, c) => D.fish(130, 344, 15, c.c("#f29d38", "mid"), c, v === 0 ? 1 : -1)),
      slot("fsh2", "右下角多一隻小魚", 468, 346, 26, "extra", "easy", (v, c) => v === 1 ? D.fish(468, 346, 15, c.c("#ef7d88", "hatch"), c, -1) : ""),
      slot("zz1", "岸邊粽子不見了", 224, 346, 24, "missing", "easy", (v, c) => v === 0 ? `<polygon points="224,326 202,360 246,360" fill="${c.c("#64a668", "light")}" ${st(c, 0.85)}/><line x1="210" y1="348" x2="238" y2="348" ${st(c, 0.7)}/>` : ""),
      slot("egg", "中下立蛋多一個微笑", 300, 346, 22, "expression", "medium", (v, c) => `<ellipse cx="300" cy="346" rx="12" ry="16" fill="${c.c("#f7e8c8", "white")}" ${st(c, 0.85)}/>` + (v === 1 ? `<circle cx="296" cy="343" r="1.5" fill="${c.ink}"/><circle cx="304" cy="343" r="1.5" fill="${c.ink}"/>` + D.smile(300, 348, 4, "happy", c) : "")),
      slot("zz2", "水裡多一朵荷花", 380, 344, 24, "extra", "medium", (v, c) => v === 1 ? D.flower(380, 344, 13, c.c("#f29cb4", "white"), c.c("#f7c948", "dark"), c, 6) : ""),
      slot("wavR", "右邊水波多一道", 528, 294, 24, "extra", "hard", (v, c) => `<path d="M500,288 Q514,280 528,288 T556,288" fill="none" ${st(c, 0.75)}/>` + (v === 1 ? `<path d="M500,302 Q514,294 528,302 T556,302" fill="none" ${st(c, 0.75)}/>` : "")),
      slot("drB", "龍頭角變成不同顏色", 142, 186, 20, "color", "hard", (v, c) => `<path d="M134,200 L142,174 L152,196 Z" fill="${v === 0 ? c.c("#f4c44e", "white") : c.c("#df4f4b", "hatch")}" ${st(c, 0.75)}/>`)
    ]
  });

  /* 4. 中秋・庭院賞月 */
  registerScene({
    id: "fest-midautumn",
    cat: "fest",
    name: "中秋・庭院賞月",
    sub: "月兔、柚子與月餅",
    trivia: "中秋節賞月、吃月餅與戴柚子帽，是全家團圓的溫暖時節，月餅圓圓的形狀代表團圓。",
    chat: "您最喜歡吃哪種口味的月餅？以前有把柚子皮做成帽子嗎？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="236" fill="${ctx.bg("#2f3c63")}"/>
        <path d="M0,236 Q180,206 360,236 T600,226 L600,380 L0,380 Z" fill="${ctx.bg("#8eb07c")}"/>
        <line x1="0" y1="236" x2="600" y2="236" ${st(ctx, 0.9)}/>
        <!-- Wooden table -->
        <rect x="190" y="274" width="220" height="18" rx="4" fill="${ctx.c("#b38458", "mid")}" ${st(ctx)}/>
        <rect x="210" y="292" width="16" height="58" fill="${ctx.c("#966c46", "dark")}" ${st(ctx)}/>
        <rect x="374" y="292" width="16" height="58" fill="${ctx.c("#966c46", "dark")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("moon", "月亮上的玉兔不見了", 470, 74, 42, "missing", "easy", (v, c) => `<circle cx="470" cy="74" r="38" fill="${c.c("#fbe38e", "white")}" ${st(c)}/>` + (v === 0 ? `<circle cx="468" cy="80" r="10" fill="${c.c("#e6c467", "hatch-soft")}" opacity="0.7"/><ellipse cx="464" cy="64" rx="3" ry="8" fill="${c.c("#e6c467", "hatch-soft")}"/><ellipse cx="472" cy="64" rx="3" ry="8" fill="${c.c("#e6c467", "hatch-soft")}"/>` : "")),
      slot("st1", "左上星星變大/變小", 76, 48, 22, "size", "medium", (v, c) => D.star(76, 48, v === 0 ? 12 : 7, c.c("#fae187", "white"), c)),
      slot("st2", "中左星星少一顆", 168, 72, 24, "count", "easy", (v, c) => D.star(158, 66, 9, c.c("#fae187", "white"), c) + (v === 0 ? D.star(182, 82, 7, c.c("#fae187", "hatch"), c) : "")),
      slot("cl1", "月亮旁雲朵位置移動", 390, 68, 30, "move", "medium", (v, c) => D.cloud(v === 0 ? 386 : 386, v === 0 ? 60 : 88, 17, c.c("#d8e1f0", "white"), c)),
      slot("cl2", "右下方多一朵雲", 554, 126, 24, "extra", "medium", (v, c) => v === 1 ? D.cloud(554, 126, 15, c.c("#d8e1f0", "hatch"), c) : ""),
      slot("trL", "左邊大樹葉子顏色變了", 78, 198, 40, "color", "easy", (v, c) => D.tree(78, 208, 38, v === 0 ? c.c("#589660", "white") : c.c("#d98b45", "hatch"), c.c("#7a553d", "dark"), c)),
      slot("bd", "樹枝上小鳥方向反了", 118, 152, 20, "flip", "hard", (v, c) => D.bird(118, 152, 11, c.c("#f2c14e", "mid"), c, v === 0 ? 1 : -1)),
      slot("spM", "夜空多一顆閃亮星", 268, 56, 20, "extra", "hard", (v, c) => v === 1 ? D.sparkle(268, 56, 12, c.c("#fae187", "hatch"), c) : ""),
      slot("spR", "樹梢右邊多一盞燈籠", 216, 156, 24, "extra", "easy", (v, c) => v === 1 ? D.lantern(216, 156, 14, c.c("#df4f4b", "hatch"), c, true) : ""),
      slot("bnL", "左邊玉兔不見了", 142, 294, 30, "missing", "easy", (v, c) => v === 0 ? D.bunny(142, 298, 24, c.c("#fffdf6", "white"), c) : ""),
      slot("bnR", "右邊小熊戴著柚子帽", 458, 294, 32, "missing", "easy", (v, c) => D.bear(458, 298, 24, c.c("#c79362", "mid"), c) + (v === 0 ? `<path d="M440,278 C440,256 476,256 476,278 Z" fill="${c.c("#92c269", "white")}" ${st(c, 0.8)}/><line x1="458" y1="260" x2="458" y2="252" ${st(c, 0.9)}/>` : "")),
      slot("mc1", "桌上月餅從 2 個變 3 個", 252, 260, 28, "count", "easy", (v, c) => {
        let s = `<ellipse cx="242" cy="264" rx="14" ry="8" fill="${c.c("#d99c52", "mid")}" ${st(c, 0.75)}/><ellipse cx="264" cy="264" rx="14" ry="8" fill="${c.c("#d99c52", "mid")}" ${st(c, 0.75)}/>`;
        if (v === 1) s += `<ellipse cx="253" cy="252" rx="13" ry="7" fill="${c.c("#e6b66f", "hatch")}" ${st(c, 0.75)}/>`;
        return s;
      }),
      slot("tp", "桌上茶壺顏色不同", 306, 258, 24, "color", "medium", (v, c) => `<circle cx="306" cy="258" r="14" fill="${v === 0 ? c.c("#78a2d4", "white") : c.c("#df646b", "hatch")}" ${st(c, 0.85)}/><circle cx="306" cy="242" r="4" fill="${c.c("#f4c44e", "dark")}" ${st(c, 0.6)}/><path d="M318,258 L330,250" ${st(c, 1.0)}/>`),
      slot("pm", "右邊柚子多一片葉子", 362, 258, 24, "count", "medium", (v, c) => `<circle cx="362" cy="260" r="14" fill="${c.c("#92c269", "light")}" ${st(c, 0.85)}/>` + D.leaf(362, 248, 8, -30, c.c("#589660", "dark"), c) + (v === 1 ? D.leaf(362, 248, 8, 30, c.c("#589660", "hatch"), c) : "")),
      slot("cup", "桌中間多一個茶杯", 336, 270, 16, "extra", "hard", (v, c) => v === 1 ? D.mug(336, 268, 7, c.c("#fffdf6", "white"), c, false) : ""),
      slot("fl1", "左下草地花朵變色", 54, 326, 22, "color", "medium", (v, c) => D.flower(54, 326, 12, v === 0 ? c.c("#f7c948", "white") : c.c("#ef7d88", "hatch"), c.c("#d98b45", "dark"), c)),
      slot("fl2", "草地中間多一朵鬱金香", 300, 344, 24, "extra", "easy", (v, c) => v === 1 ? D.tulip(300, 338, 16, c.c("#f28fa2", "hatch"), c) : ""),
      slot("fl3", "右下角花朵數量不同", 538, 326, 26, "count", "medium", (v, c) => D.flower(526, 328, 10, c.c("#f28fa2", "white"), c.c("#f7c948", "dark"), c) + (v === 0 ? D.flower(554, 322, 10, c.c("#87b4d9", "hatch"), c.c("#f7c948", "dark"), c) : "")),
      slot("msh", "右邊草叢小香菇不見了", 522, 256, 22, "missing", "medium", (v, c) => v === 0 ? D.mushroom(522, 256, 14, c.c("#d8564f", "hatch"), c, 3) : ""),
      slot("starC", "天空中間偏右星數不同", 322, 104, 24, "count", "hard", (v, c) => D.star(314, 98, 7, c.c("#fae187", "white"), c) + (v === 1 ? D.star(336, 112, 6, c.c("#fae187", "hatch"), c) : "")),
      slot("ht", "樹下草地多一顆愛心", 226, 346, 20, "extra", "hard", (v, c) => v === 1 ? D.heart(226, 346, 9, c.c("#ef7d88", "hatch"), c) : ""),
      slot("cat", "遠方草坡多一隻小貓", 342, 212, 22, "extra", "medium", (v, c) => v === 1 ? D.cat(342, 212, 14, c.c("#f2b67d", "light"), c) : ""),
      slot("bf", "左邊小花旁蝴蝶不見了", 104, 336, 22, "missing", "hard", (v, c) => v === 0 ? D.butterfly(104, 336, 11, c.c("#f4c44e", "hatch"), c) : ""),
      slot("bnT", "桌子左下多一顆小橘子", 268, 346, 18, "extra", "hard", (v, c) => v === 1 ? `<circle cx="268" cy="346" r="10" fill="${c.c("#f29d38", "hatch")}" ${st(c, 0.8)}/>` : "")
    ]
  });

  /* 5. 聖誕・溫馨客廳 */
  registerScene({
    id: "fest-xmas",
    cat: "fest",
    name: "聖誕・溫馨客廳",
    sub: "聖誕樹、禮物與壁爐",
    trivia: "傳統上聖誕襪掛在壁爐邊，傳說是希望聖誕老公公能從煙囪把禮物放進襪子裡。",
    chat: "如果有一個聖誕願望，您今年最希望收到什麼禮物呢？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="278" fill="${ctx.bg("#f8eedc")}"/>
        <rect x="0" y="278" width="600" height="102" fill="${ctx.bg("#d8be9a")}"/>
        <line x1="0" y1="278" x2="600" y2="278" ${st(ctx)}/>
        <!-- Tree -->
        <rect x="136" y="268" width="28" height="36" fill="${ctx.c("#8a5d3b", "dark")}" ${st(ctx)}/>
        <polygon points="150,74 70,192 230,192" fill="${ctx.c("#4f8f5c", "light")}" ${st(ctx, 1.05)}/>
        <polygon points="150,124 58,236 242,236" fill="${ctx.c("#4f8f5c", "light")}" ${st(ctx, 1.05)}/>
        <polygon points="150,174 48,274 252,274" fill="${ctx.c("#4f8f5c", "light")}" ${st(ctx, 1.05)}/>
        <!-- Fireplace -->
        <rect x="372" y="156" width="166" height="122" fill="${ctx.c("#c7785b", "hatch-soft")}" ${st(ctx)}/>
        <rect x="360" y="144" width="190" height="16" rx="3" fill="${ctx.c("#9c6742", "mid")}" ${st(ctx)}/>
        <path d="M406,278 L406,216 C406,184 504,184 504,216 L504,278 Z" fill="${ctx.c("#3e3532", "dark")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("top", "樹頂星星不見了", 150, 62, 24, "missing", "easy", (v, c) => v === 0 ? D.star(150, 62, 18, c.c("#f7d05b", "white"), c) : ""),
      slot("o1", "樹上最左裝飾球變色", 118, 162, 18, "color", "easy", (v, c) => `<circle cx="118" cy="162" r="9" fill="${v === 0 ? c.c("#df4f4b", "white") : c.c("#7ca9d8", "hatch")}" ${st(c, 0.75)}/>`),
      slot("o2", "樹上中間裝飾球變星星", 152, 198, 18, "shape", "medium", (v, c) => v === 0 ? `<circle cx="152" cy="198" r="9" fill="${c.c("#f7d05b", "white")}" ${st(c, 0.75)}/>` : D.star(152, 198, 10, c.c("#f7d05b", "hatch"), c)),
      slot("o3", "樹上右上裝飾球不見了", 184, 174, 18, "missing", "hard", (v, c) => v === 0 ? `<circle cx="184" cy="174" r="8" fill="${c.c("#f28fa2", "hatch")}" ${st(c, 0.75)}/>` : ""),
      slot("o4", "樹下左邊多一顆裝飾球", 102, 244, 18, "extra", "medium", (v, c) => v === 1 ? `<circle cx="102" cy="244" r="9" fill="${c.c("#7ca9d8", "hatch")}" ${st(c, 0.75)}/>` : ""),
      slot("o5", "樹下右邊裝飾球數量不同", 198, 248, 22, "count", "medium", (v, c) => `<circle cx="188" cy="248" r="8" fill="${c.c("#df4f4b", "white")}" ${st(c, 0.7)}/>` + (v === 1 ? `<circle cx="208" cy="246" r="8" fill="${c.c("#f7d05b", "hatch")}" ${st(c, 0.7)}/>` : "")),
      slot("wr", "壁爐上方花圈顏色不同", 455, 84, 34, "color", "easy", (v, c) => `<circle cx="455" cy="84" r="24" fill="none" stroke="${v === 0 ? c.c("#4f8f5c", "light") : c.c("#d8564f", "hatch")}" stroke-width="11"/><circle cx="455" cy="84" r="29" fill="none" ${st(c, 0.8)}/><circle cx="455" cy="84" r="18" fill="none" ${st(c, 0.8)}/>` + D.heart(455, 108, 7, c.c("#df4f4b", "dark"), c)),
      slot("sk1", "左邊聖誕襪不見了", 392, 180, 22, "missing", "easy", (v, c) => v === 0 ? `<path d="M384,160 L398,160 L398,184 L408,188 C412,194 404,200 396,198 L384,192 Z" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.75)}/>` : ""),
      slot("sk2", "中間多一隻聖誕襪", 454, 180, 22, "extra", "medium", (v, c) => v === 1 ? `<path d="M446,160 L460,160 L460,184 L470,188 C474,194 466,200 458,198 L446,192 Z" fill="${c.c("#4f8f5c", "white")}" ${st(c, 0.75)}/>` : ""),
      slot("sk3", "右邊聖誕襪換成條紋", 516, 180, 22, "color", "hard", (v, c) => `<path d="M508,160 L522,160 L522,184 L532,188 C536,194 528,200 520,198 L508,192 Z" fill="${v === 0 ? c.c("#df4f4b", "white") : c.c("#7ca9d8", "stripe")}" ${st(c, 0.75)}/>`),
      slot("cnd", "壁爐上蠟燭少一根", 386, 130, 22, "count", "medium", (v, c) => `<rect x="378" y="124" width="8" height="20" fill="${c.c("#fffdf6", "white")}" ${st(c, 0.7)}/><ellipse cx="382" cy="117" rx="3" ry="6" fill="${c.c("#f7a93b", "dark")}"/>` + (v === 0 ? `<rect x="394" y="118" width="8" height="26" fill="${c.c("#fffdf6", "white")}" ${st(c, 0.7)}/><ellipse cx="398" cy="111" rx="3" ry="6" fill="${c.c("#f7a93b", "dark")}"/>` : "")),
      slot("mug", "壁爐上多一杯熱可可", 522, 130, 20, "extra", "medium", (v, c) => v === 1 ? D.mug(522, 134, 10, c.c("#df4f4b", "hatch"), c, true) : ""),
      slot("fire", "壁爐火焰大/小不同", 455, 250, 26, "size", "easy", (v, c) => {
        const s = v === 0 ? 1 : 0.62;
        return `<g transform="translate(455,274) scale(${s})"><path d="M-24,0 C-30,-28 -8,-42 0,-56 C10,-36 28,-28 24,0 Z" fill="${c.c("#f29d38", "hatch")}" ${st(c, 0.8)}/><path d="M-12,0 C-14,-16 -4,-22 0,-30 C6,-20 14,-14 12,0 Z" fill="${c.c("#fae187", "white")}" ${st(c, 0.65)}/></g>`;
      }),
      slot("win", "中間牆上窗戶下雪/晴朗", 300, 104, 34, "count", "easy", (v, c) => `<rect x="272" y="72" width="56" height="64" rx="3" fill="${c.c("#6481ad", "light")}" ${st(c)}/><line x1="300" y1="72" x2="300" y2="136" ${st(c, 0.7)}/><line x1="272" y1="104" x2="328" y2="104" ${st(c, 0.7)}/>` + (v === 0 ? `<circle cx="286" cy="88" r="3" fill="#fff"/><circle cx="314" cy="92" r="3" fill="#fff"/><circle cx="288" cy="118" r="3" fill="#fff"/><circle cx="316" cy="122" r="3" fill="#fff"/>` : "")),
      slot("cl", "牆左上時鐘時間不同", 54, 72, 24, "flip", "hard", (v, c) => D.clock(54, 72, 20, c.c("#e6c07b", "light"), c, v === 0 ? -90 : 0, v === 0 ? 45 : 180)),
      slot("g1", "樹下左邊禮物盒變色", 68, 304, 28, "color", "easy", (v, c) => D.gift(68, 306, 34, 28, v === 0 ? c.c("#df4f4b", "white") : c.c("#7ca9d8", "hatch"), c.c("#f7d05b", "mid"), c, true)),
      slot("g2", "樹下中間禮物盒蝴蝶結不見", 150, 314, 28, "missing", "medium", (v, c) => D.gift(150, 314, 38, 28, c.c("#f7d05b", "light"), c.c("#df4f4b", "dark"), c, v === 0)),
      slot("g3", "樹下右邊多一個小禮物", 232, 314, 26, "extra", "easy", (v, c) => v === 1 ? D.gift(232, 314, 28, 24, c.c("#8a6db5", "hatch"), c.c("#fffdf6", "white"), c, true) : ""),
      slot("bear", "地毯中間小熊眼睛閉起來", 316, 318, 28, "expression", "medium", (v, c) => v === 0 ? D.bear(316, 322, 22, c.c("#c79362", "mid"), c) : D.cat(316, 322, 22, c.c("#e6a866", "white"), c)),
      slot("sm", "右下角雪人擺飾不見了", 548, 322, 28, "missing", "easy", (v, c) => v === 0 ? `<circle cx="548" cy="336" r="16" fill="#fff" ${st(c, 0.85)}/><circle cx="548" cy="312" r="12" fill="#fff" ${st(c, 0.85)}/><circle cx="544" cy="310" r="1.8" fill="${c.ink}"/><circle cx="552" cy="310" r="1.8" fill="${c.ink}"/><polygon points="548,313 558,316 548,318" fill="${c.c("#f29d38", "dark")}"/>` : ""),
      slot("spL", "左上角多一顆雪花星", 232, 54, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(232, 54, 11, c.c("#7ca9d8", "hatch"), c) : ""),
      slot("spR", "右上角星星顏色不同", 554, 54, 20, "color", "hard", (v, c) => D.star(554, 54, 12, v === 0 ? c.c("#f7d05b", "white") : c.c("#df4f4b", "hatch"), c)),
      slot("ht", "左下地毯多一顆愛心", 242, 356, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(242, 356, 9, c.c("#df646b", "hatch"), c) : ""),
      slot("fl", "右下地板多一根拐杖糖", 442, 344, 24, "extra", "medium", (v, c) => v === 1 ? `<path d="M436,360 L436,334 C436,324 452,324 452,334" fill="none" stroke="${c.c("#df4f4b", "dark")}" stroke-width="6" stroke-linecap="round"/>` : "")
    ]
  });

  /* 6. 萬聖・南瓜前院 */
  registerScene({
    id: "fest-halloween",
    cat: "fest",
    name: "萬聖・南瓜前院",
    sub: "南瓜燈、小幽靈與貓咪",
    trivia: "萬聖節的南瓜燈原本是用大頭菜刻的，後來移居美洲的人發現南瓜更大、更好刻，才改成南瓜燈。",
    chat: "如果您參加萬聖節變裝派對，會想扮成什麼可愛的角色？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="236" fill="${ctx.bg("#463f66")}"/>
        <rect x="0" y="236" width="600" height="144" fill="${ctx.bg("#8c9273")}"/>
        <rect x="210" y="138" width="180" height="128" fill="${ctx.c("#e6cfa8", "light")}" ${st(ctx)}/>
        <polygon points="184,138 300,72 416,138" fill="${ctx.c("#7a5c7e", "hatch-soft")}" ${st(ctx)}/>
        <rect x="274" y="196" width="52" height="70" rx="22" fill="${ctx.c("#9c6742", "mid")}" ${st(ctx)}/>
        <line x1="0" y1="266" x2="600" y2="266" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("moon", "滿月變彎月", 92, 64, 34, "shape", "easy", (v, c) => v === 0 ? `<circle cx="92" cy="64" r="28" fill="${c.c("#fbe38e", "white")}" ${st(c)}/>` : D.crescent(92, 64, 28, c.c("#fbe38e", "hatch"), c)),
      slot("bat1", "左邊小蝙蝠少一隻", 190, 62, 24, "missing", "medium", (v, c) => v === 0 ? `<path d="M174,62 Q182,50 190,62 Q198,50 206,62 Q198,66 190,62 Q182,66 174,62Z" fill="${c.ink}"/>` : ""),
      slot("bat2", "右邊多一朵雲", 456, 62, 28, "extra", "easy", (v, c) => v === 1 ? D.cloud(456, 62, 18, c.c("#cfd6e6", "white"), c) : ""),
      slot("st1", "右上星星變色", 542, 46, 20, "color", "hard", (v, c) => D.star(542, 46, 12, v === 0 ? c.c("#fbe38e", "white") : c.c("#ef7d88", "hatch"), c)),
      slot("gh1", "左邊小幽靈不見了", 136, 186, 28, "missing", "easy", (v, c) => v === 0 ? `<path d="M118,202 L118,176 C118,158 154,158 154,176 L154,202 L145,194 L136,202 L127,194 Z" fill="#fff" ${st(c, 0.85)}/><circle cx="130" cy="178" r="2.2" fill="${c.ink}"/><circle cx="142" cy="178" r="2.2" fill="${c.ink}"/>` : ""),
      slot("gh2", "右邊小幽靈笑臉變驚訝", 464, 178, 28, "expression", "medium", (v, c) => `<path d="M446,194 L446,168 C446,150 482,150 482,168 L482,194 L473,186 L464,194 L455,186 Z" fill="#fff" ${st(c, 0.85)}/><circle cx="458" cy="170" r="2.2" fill="${c.ink}"/><circle cx="470" cy="170" r="2.2" fill="${c.ink}"/>` + D.smile(464, 178, 5, v === 0 ? "happy" : "o", c)),
      slot("winL", "左窗戶亮燈/暗燈", 242, 174, 22, "color", "easy", (v, c) => `<rect x="226" y="158" width="32" height="32" rx="2" fill="${v === 0 ? c.c("#fbe38e", "white") : c.c("#4f5670", "hatch")}" ${st(c, 0.8)}/>`),
      slot("winR", "右窗戶變圓窗", 358, 174, 22, "shape", "medium", (v, c) => v === 0 ? `<rect x="342" y="158" width="32" height="32" rx="2" fill="${c.c("#fbe38e", "white")}" ${st(c, 0.8)}/>` : `<circle cx="358" cy="174" r="16" fill="${c.c("#fbe38e", "hatch")}" ${st(c, 0.8)}/>`),
      slot("door", "門上花圈/星星不同", 300, 224, 18, "shape", "hard", (v, c) => v === 0 ? D.star(300, 224, 9, c.c("#f7d05b", "white"), c) : D.heart(300, 224, 9, c.c("#df4f4b", "hatch"), c)),
      slot("pk1", "門左南瓜有沒有臉", 214, 286, 26, "expression", "easy", (v, c) => D.pumpkin(214, 286, 22, c.c("#f28f3b", "light"), c, v === 0)),
      slot("pk2", "門右南瓜不見了", 386, 286, 26, "missing", "easy", (v, c) => v === 0 ? D.pumpkin(386, 286, 22, c.c("#f28f3b", "hatch"), c, true) : ""),
      slot("pk3", "左下大南瓜變色", 88, 326, 32, "color", "easy", (v, c) => D.pumpkin(88, 326, 30, v === 0 ? c.c("#f28f3b", "white") : c.c("#7aa874", "hatch"), c, true)),
      slot("cat", "前院黑貓換方向", 300, 324, 28, "expression", "medium", (v, c) => D.cat(300, 324, 22, c.c("#4a4552", "dark"), c, v === 0 ? "happy" : "sleep")),
      slot("hat", "屋頂多一頂巫婆帽", 300, 62, 26, "extra", "easy", (v, c) => v === 1 ? `<ellipse cx="300" cy="72" rx="26" ry="6" fill="${c.c("#5d4278", "dark")}" ${st(c, 0.8)}/><polygon points="282,70 300,32 318,70" fill="${c.c("#5d4278", "dark")}" ${st(c, 0.8)}/>` : ""),
      slot("trL", "最左枯樹變松樹", 42, 224, 28, "shape", "medium", (v, c) => v === 0 ? D.pine(42, 232, 28, c.c("#4f6f52", "light"), c.c("#694c38", "dark"), c) : D.tree(42, 226, 26, c.c("#d98b45", "hatch"), c.c("#694c38", "dark"), c)),
      slot("trR", "最右邊樹上多一隻貓頭鷹", 548, 204, 28, "extra", "medium", (v, c) => D.tree(548, 226, 26, c.c("#5a6c5a", "light"), c.c("#694c38", "dark"), c) + (v === 1 ? D.bird(548, 198, 11, c.c("#f2c14e", "hatch"), c, -1) : "")),
      slot("cd1", "草地糖果多一顆", 168, 344, 24, "extra", "medium", (v, c) => v === 1 ? `<g transform="translate(168,344)"><polygon points="-20,-6 -10,0 -20,6" fill="${c.c("#f28fa2", "hatch")}" ${st(c, 0.7)}/><polygon points="20,-6 10,0 20,6" fill="${c.c("#f28fa2", "hatch")}" ${st(c, 0.7)}/><ellipse cx="0" cy="0" rx="11" ry="8" fill="${c.c("#f7d05b", "white")}" ${st(c, 0.75)}/></g>` : ""),
      slot("cd2", "右前草地棒棒糖顏色不同", 464, 336, 24, "color", "hard", (v, c) => `<line x1="464" y1="336" x2="464" y2="366" ${st(c, 0.9)}/><circle cx="464" cy="332" r="13" fill="${v === 0 ? c.c("#ef7d88", "white") : c.c("#8a6db5", "hatch")}" ${st(c, 0.85)}/>`),
      slot("msh", "右下角蘑菇不見了", 538, 338, 24, "missing", "medium", (v, c) => v === 0 ? D.mushroom(538, 338, 16, c.c("#d8564f", "hatch"), c, 3) : ""),
      slot("fl1", "屋前左花朵不見", 242, 346, 20, "missing", "hard", (v, c) => v === 0 ? D.flower(242, 346, 10, c.c("#f7c948", "white"), c.c("#d98b45", "dark"), c) : ""),
      slot("fl2", "屋前右花朵變兩朵", 362, 346, 22, "count", "hard", (v, c) => D.flower(356, 346, 9, c.c("#f28fa2", "white"), c.c("#f7c948", "dark"), c) + (v === 1 ? D.flower(376, 342, 8, c.c("#87b4d9", "hatch"), c.c("#f7c948", "dark"), c) : "")),
      slot("sp", "屋左上方多一顆閃電星", 184, 118, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(184, 118, 10, c.c("#fbe38e", "hatch"), c) : ""),
      slot("ln", "屋簷下吊一顆小燈籠", 412, 138, 20, "extra", "medium", (v, c) => v === 1 ? D.lantern(412, 148, 12, c.c("#f28f3b", "hatch"), c, false) : ""),
      slot("wd", "左上柵欄旁多一顆小愛心", 28, 346, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(28, 346, 9, c.c("#ef7d88", "hatch"), c) : "")
    ]
  });

  /* 7. 生日・派對餐桌 */
  registerScene({
    id: "fest-bday",
    cat: "fest",
    name: "生日・派對餐桌",
    sub: "蛋糕、氣球與彩旗",
    trivia: "吹生日蠟燭許願的習俗流傳自古希臘，人們相信升起的燭煙會把心願送到天上。",
    chat: "您印象最深刻的一次生日派對是怎麼過的？最想吃什麼口味的蛋糕？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="260" fill="${ctx.bg("#fff6ec")}"/>
        <rect x="0" y="260" width="600" height="120" fill="${ctx.bg("#eedcc4")}"/>
        <rect x="90" y="246" width="420" height="32" rx="6" fill="${ctx.c("#f2a6b3", "light")}" ${st(ctx)}/>
        <rect x="116" y="278" width="368" height="82" fill="${ctx.c("#fffdf8", "white")}" ${st(ctx)}/>
        <!-- Big cake -->
        <rect x="236" y="196" width="128" height="54" rx="6" fill="${ctx.c("#f7d6e0", "light")}" ${st(ctx)}/>
        <rect x="256" y="156" width="88" height="42" rx="5" fill="${ctx.c("#fffdf6", "white")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("bnt", "上方彩旗顏色數量不同", 300, 38, 40, "count", "easy", (v, c) => D.bunting(60, 26, 540, 26, v === 0 ? 8 : 6, [c.c("#ef7d88", "hatch"), c.c("#f7d05b", "white"), c.c("#7ca9d8", "mid"), c.c("#77b887", "light")], c)),
      slot("bl1", "左上粉紅氣球不見了", 88, 108, 30, "missing", "easy", (v, c) => v === 0 ? D.balloon(88, 100, 22, c.c("#ef7d88", "white"), c, 46) : ""),
      slot("bl2", "左中黃氣球變藍氣球", 146, 128, 28, "color", "easy", (v, c) => D.balloon(146, 120, 20, v === 0 ? c.c("#f7d05b", "white") : c.c("#7ca9d8", "hatch"), c, 42)),
      slot("bl3", "右上綠氣球多一顆", 458, 122, 28, "extra", "easy", (v, c) => D.balloon(458, 120, 20, c.c("#77b887", "light"), c, 40) + (v === 1 ? D.balloon(426, 98, 15, c.c("#f7d05b", "hatch"), c, 30) : "")),
      slot("bl4", "最右紫氣球換成愛心", 522, 108, 28, "shape", "medium", (v, c) => v === 0 ? D.balloon(522, 100, 22, c.c("#9c7ec4", "white"), c, 46) : D.heart(522, 100, 20, c.c("#ef7d88", "hatch"), c)),
      slot("cnd", "蛋糕上蠟燭從 3 根變 5 根", 300, 124, 34, "count", "easy", (v, c) => {
        const xs = v === 0 ? [276, 300, 324] : [264, 282, 300, 318, 336];
        return xs.map((x) => `<rect x="${x - 3}" y="128" width="6" height="28" fill="${c.c("#f7d05b", "white")}" ${st(c, 0.7)}/><ellipse cx="${x}" cy="120" rx="3" ry="6" fill="${c.c("#f28f3b", "dark")}"/>`).join("");
      }),
      slot("ch1", "上層蛋糕多一排點點", 300, 178, 28, "count", "medium", (v, c) => {
        const xs = v === 0 ? [274, 300, 326] : [268, 284, 300, 316, 332];
        return xs.map((x) => `<circle cx="${x}" cy="178" r="4.5" fill="${c.c("#ef7d88", "dark")}"/>`).join("");
      }),
      slot("ch2", "下層蛋糕蝴蝶結不見了", 300, 224, 28, "missing", "medium", (v, c) => v === 0 ? D.heart(300, 224, 12, c.c("#df4f4b", "hatch"), c) : ""),
      slot("ccL", "左邊杯子蛋糕櫻桃不見", 174, 228, 26, "missing", "easy", (v, c) => D.cupcake(174, 228, 22, c.c("#fffdf6", "white"), c.c("#8c6239", "mid"), c, v === 0)),
      slot("ccR", "右邊杯子蛋糕換色", 426, 228, 26, "color", "medium", (v, c) => D.cupcake(426, 228, 22, v === 0 ? c.c("#7ca9d8", "white") : c.c("#f28fa2", "hatch"), c.c("#e6c07b", "mid"), c, true)),
      slot("cat", "桌左邊小貓睜眼/閉眼", 64, 222, 26, "expression", "medium", (v, c) => D.cat(64, 224, 20, c.c("#f2b67d", "light"), c, v === 0 ? "happy" : "sleep")),
      slot("bn", "桌右邊小熊出現/消失", 536, 222, 28, "missing", "easy", (v, c) => v === 0 ? D.bear(536, 224, 20, c.c("#c79362", "mid"), c) : ""),
      slot("g1", "桌下最左禮物盒變色", 162, 326, 28, "color", "easy", (v, c) => D.gift(162, 326, 40, 34, v === 0 ? c.c("#7ca9d8", "white") : c.c("#ef7d88", "hatch"), c.c("#f7d05b", "mid"), c, true)),
      slot("g2", "桌下中間禮物盒少蝴蝶結", 252, 332, 26, "missing", "medium", (v, c) => D.gift(252, 332, 36, 28, c.c("#77b887", "light"), c.c("#df4f4b", "dark"), c, v === 0)),
      slot("g3", "桌下右邊多一個禮物盒", 342, 332, 26, "extra", "easy", (v, c) => v === 1 ? D.gift(342, 332, 34, 28, c.c("#f7d05b", "hatch"), c.c("#8a6db5", "dark"), c, true) : ""),
      slot("g4", "桌下最右禮盒換成氣球/帽子", 434, 326, 28, "shape", "medium", (v, c) => v === 0 ? `<polygon points="434,296 414,344 454,344" fill="${c.c("#ef7d88", "hatch")}" ${st(c, 0.85)}/><circle cx="434" cy="292" r="5" fill="${c.c("#f7d05b", "white")}" ${st(c, 0.6)}/>` : D.gift(434, 326, 36, 30, c.c("#9c7ec4", "white"), c.c("#f7d05b", "dark"), c, true)),
      slot("mu1", "左上音符不見了", 216, 78, 18, "missing", "hard", (v, c) => v === 0 ? D.musicNote(216, 78, 14, c.c("#7ca9d8", "dark"), c) : ""),
      slot("mu2", "右上多一個音符", 374, 82, 18, "extra", "hard", (v, c) => v === 1 ? D.musicNote(374, 82, 14, c.c("#ef7d88", "hatch"), c) : ""),
      slot("st1", "蛋糕上方左星變閃亮", 224, 152, 18, "shape", "hard", (v, c) => v === 0 ? D.star(224, 152, 10, c.c("#f7d05b", "white"), c) : D.sparkle(224, 152, 12, c.c("#f7d05b", "hatch"), c)),
      slot("st2", "蛋糕上方右星不見了", 376, 152, 18, "missing", "hard", (v, c) => v === 0 ? D.star(376, 152, 10, c.c("#ef7d88", "hatch"), c) : ""),
      slot("fl1", "左下角小花數量不同", 54, 336, 22, "count", "medium", (v, c) => D.flower(54, 336, 11, c.c("#f28fa2", "white"), c.c("#f7c948", "dark"), c) + (v === 1 ? D.flower(78, 344, 9, c.c("#7ca9d8", "hatch"), c.c("#f7c948", "dark"), c) : "")),
      slot("fl2", "右下角多一隻小鳥", 546, 338, 22, "extra", "medium", (v, c) => v === 1 ? D.bird(546, 338, 12, c.c("#f7d05b", "hatch"), c, -1) : ""),
      slot("sp1", "左牆多一顆愛心貼紙", 38, 148, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(38, 148, 10, c.c("#ef7d88", "hatch"), c) : ""),
      slot("sp2", "右牆時鐘時間不一樣", 554, 156, 20, "flip", "hard", (v, c) => D.clock(554, 156, 16, c.c("#e6c07b", "light"), c, v === 0 ? -90 : 30, v === 0 ? 0 : 180))
    ]
  });

  /* 8. 情人・野餐約會 */
  registerScene({
    id: "fest-valentine",
    cat: "fest",
    name: "情人・野餐約會",
    sub: "野餐墊、花束與氣球",
    trivia: "浪漫的野餐文化流行於十九世紀歐洲，帶著格子餐布與甜點在草地上享受陽光，非常愜意。",
    chat: "您最喜歡和家人朋友去哪裡野餐？野餐籃裡必帶哪樣點心？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="196" fill="${ctx.bg("#e8f3fa")}"/>
        <path d="M0,196 Q160,152 340,192 T600,178 L600,380 L0,380 Z" fill="${ctx.bg("#b8dba3")}"/>
        <!-- Picnic blanket -->
        <polygon points="164,256 436,256 492,356 108,356" fill="${ctx.c("#f6c5ce", "hatch-soft")}" ${st(ctx)}/>
        <line x1="254" y1="256" x2="236" y2="356" stroke="#fff" stroke-width="4" opacity="0.65"/>
        <line x1="346" y1="256" x2="364" y2="356" stroke="#fff" stroke-width="4" opacity="0.65"/>
      `;
    },
    slots: [
      slot("sun", "左上太陽角度不同", 76, 56, 28, "count", "easy", (v, c) => D.sun(76, 56, 18, c.c("#f7d05b", "white"), c, v === 0 ? 8 : 5)),
      slot("cl1", "天空雲朵數量不同", 204, 58, 28, "missing", "easy", (v, c) => v === 0 ? D.cloud(204, 58, 17, c.c("#fffdf8", "white"), c) : ""),
      slot("bd1", "天空愛心氣球不見了", 362, 74, 28, "missing", "easy", (v, c) => v === 0 ? D.heart(362, 68, 18, c.c("#ef7d88", "hatch"), c) + `<line x1="362" y1="80" x2="362" y2="122" ${st(c, 0.7)}/>` : ""),
      slot("bl2", "右上多一顆圓氣球", 442, 76, 26, "extra", "easy", (v, c) => v === 1 ? D.balloon(442, 68, 17, c.c("#f7d05b", "white"), c, 44) : ""),
      slot("brd", "遠處小鳥方向反了", 528, 62, 24, "flip", "medium", (v, c) => D.bird(528, 62, 13, c.c("#7ca9d8", "mid"), c, v === 0 ? -1 : 1)),
      slot("trL", "左邊大樹葉色變了", 68, 206, 36, "color", "easy", (v, c) => D.tree(68, 214, 34, v === 0 ? c.c("#64a668", "white") : c.c("#f2a6b3", "hatch"), c.c("#8c6239", "dark"), c)),
      slot("trR", "右邊大樹少一棵", 538, 204, 34, "missing", "easy", (v, c) => v === 0 ? D.tree(538, 212, 32, c.c("#64a668", "light"), c.c("#8c6239", "dark"), c) : ""),
      slot("bf1", "樹旁多一隻蝴蝶", 136, 174, 20, "extra", "medium", (v, c) => v === 1 ? D.butterfly(136, 174, 12, c.c("#f7d05b", "hatch"), c) : ""),
      slot("bn", "野餐墊左邊小熊換顏色", 214, 268, 28, "color", "easy", (v, c) => D.bear(214, 272, 22, v === 0 ? c.c("#c79362", "white") : c.c("#9c7ec4", "hatch"), c)),
      slot("by", "野餐墊右邊小兔出現/消失", 386, 268, 28, "missing", "medium", (v, c) => v === 0 ? D.bunny(386, 272, 22, c.c("#fffdf6", "white"), c) : ""),
      slot("bsk", "野餐籃手把不見了", 300, 268, 28, "missing", "medium", (v, c) => (v === 0 ? `<path d="M276,262 C276,232 324,232 324,262" fill="none" ${st(c, 1.1)}/>` : "") + `<rect x="270" y="260" width="60" height="32" rx="5" fill="${c.c("#d99c52", "mid")}" ${st(c)}/>`),
      slot("cc", "左邊杯子蛋糕櫻桃不見", 206, 326, 22, "missing", "medium", (v, c) => D.cupcake(206, 326, 18, c.c("#fffdf6", "white"), c.c("#df4f4b", "mid"), c, v === 0)),
      slot("mug1", "中間茶杯換成愛心餅乾", 300, 326, 22, "shape", "medium", (v, c) => v === 0 ? D.mug(300, 326, 12, c.c("#7ca9d8", "white"), c, true) : D.heart(300, 326, 13, c.c("#d98b45", "hatch"), c)),
      slot("mug2", "右邊多一個水果杯", 392, 326, 22, "extra", "easy", (v, c) => v === 1 ? D.mug(392, 326, 12, c.c("#f7d05b", "hatch"), c, false) : ""),
      slot("fl1", "左下角花朵多一朵", 54, 304, 24, "count", "medium", (v, c) => D.flower(44, 304, 10, c.c("#f28fa2", "white"), c.c("#f7c948", "dark"), c) + (v === 1 ? D.flower(68, 298, 9, c.c("#fffdf6", "hatch"), c.c("#f7c948", "dark"), c) : "")),
      slot("fl2", "左上草坡鬱金香顏色不同", 142, 222, 22, "color", "hard", (v, c) => D.tulip(142, 222, 14, v === 0 ? c.c("#ef7d88", "white") : c.c("#f7d05b", "hatch"), c)),
      slot("fl3", "右下草地花朵變形", 546, 322, 24, "shape", "medium", (v, c) => v === 0 ? D.flower(546, 322, 12, c.c("#f7c948", "white"), c.c("#d98b45", "dark"), c) : D.tulip(546, 320, 15, c.c("#9c7ec4", "hatch"), c)),
      slot("ht1", "天空中央偏左多一顆愛心", 282, 102, 20, "extra", "hard", (v, c) => v === 1 ? D.heart(282, 102, 10, c.c("#ef7d88", "hatch"), c) : ""),
      slot("ht2", "野餐墊前緣多一顆星", 300, 362, 18, "extra", "hard", (v, c) => v === 1 ? D.star(300, 362, 9, c.c("#f7d05b", "hatch"), c) : ""),
      slot("msh", "左草地多一朵蘑菇", 92, 344, 22, "extra", "hard", (v, c) => v === 1 ? D.mushroom(92, 344, 13, c.c("#d8564f", "hatch"), c, 2) : ""),
      slot("cat", "右草地多一隻睡覺貓", 488, 286, 24, "extra", "medium", (v, c) => v === 1 ? D.cat(488, 286, 16, c.c("#f2b67d", "light"), c, "sleep") : ""),
      slot("gft", "草地右邊小禮物不見了", 472, 346, 22, "missing", "medium", (v, c) => v === 0 ? D.gift(472, 346, 26, 22, c.c("#ef7d88", "hatch"), c.c("#fff", "white"), c, true) : ""),
      slot("mu", "小熊頭上音符不見了", 214, 212, 18, "missing", "hard", (v, c) => v === 0 ? D.musicNote(214, 212, 12, c.c("#ef7d88", "dark"), c) : ""),
      slot("sp", "天空多一顆閃亮星", 142, 114, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(142, 114, 11, c.c("#f7d05b", "hatch"), c) : "")
    ]
  });

  /* 9. 母親・康乃馨茶席 */
  registerScene({
    id: "fest-mother",
    cat: "fest",
    name: "母親・康乃馨茶席",
    sub: "花瓶、蛋糕與感謝卡",
    trivia: "康乃馨是母親節的代表花朵，粉紅與紅色康乃馨象徵對媽媽溫暖的感謝與愛。",
    chat: "最想和媽媽或家人說的一句感謝是什麼？喜歡喝紅茶還是花草茶？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="248" fill="${ctx.bg("#fdf2f3")}"/>
        <rect x="0" y="248" width="600" height="132" fill="${ctx.bg("#e6cdb2")}"/>
        <line x1="0" y1="248" x2="600" y2="248" ${st(ctx)}/>
        <rect x="210" y="42" width="180" height="132" rx="4" fill="${ctx.c("#dceef8", "light")}" ${st(ctx)}/>
        <line x1="300" y1="42" x2="300" y2="174" ${st(ctx, 0.85)}/>
        <rect x="116" y="264" width="368" height="22" rx="5" fill="${ctx.c("#f2d0d8", "light")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("cl", "左牆時鐘時間不同", 84, 92, 26, "flip", "medium", (v, c) => D.clock(84, 92, 22, c.c("#f2d0d8", "light"), c, v === 0 ? -90 : 30, v === 0 ? 0 : 120)),
      slot("fr", "右牆畫框內容不同", 506, 98, 30, "shape", "easy", (v, c) => `<rect x="476" y="68" width="60" height="58" rx="3" fill="${c.c("#fffdf8", "white")}" ${st(c)}/>` + (v === 0 ? D.heart(506, 98, 15, c.c("#ef7d88", "hatch"), c) : D.flower(506, 98, 14, c.c("#f7d05b", "white"), c.c("#ef7d88", "dark"), c))),
      slot("wCl", "窗外雲朵不見了", 252, 74, 24, "missing", "easy", (v, c) => v === 0 ? D.cloud(252, 74, 15, c.c("#fff", "white"), c) : ""),
      slot("wSn", "窗外太陽多一倍光芒", 352, 76, 24, "count", "medium", (v, c) => D.sun(352, 76, 11, c.c("#f7d05b", "white"), c, v === 0 ? 8 : 5)),
      slot("wBd", "窗台小鳥方向反了", 256, 154, 22, "flip", "hard", (v, c) => D.bird(256, 154, 11, c.c("#f29cb4", "mid"), c, v === 0 ? 1 : -1)),
      slot("wFl", "窗台多一朵小花", 352, 158, 22, "extra", "medium", (v, c) => v === 1 ? D.flower(352, 158, 10, c.c("#f7d05b", "hatch"), c.c("#df4f4b", "dark"), c) : ""),
      slot("vase", "花瓶上康乃馨少一朵", 192, 214, 34, "count", "easy", (v, c) => {
        let s = `<line x1="192" y1="226" x2="178" y2="188" ${st(c, 0.9)}/><line x1="192" y1="226" x2="206" y2="188" ${st(c, 0.9)}/>`;
        s += D.flower(176, 184, 11, c.c("#ef7d88", "white"), c.c("#df4f4b", "dark"), c, 6);
        s += D.flower(208, 184, 11, c.c("#f29cb4", "hatch"), c.c("#df4f4b", "dark"), c, 6);
        if (v === 0) s += `<line x1="192" y1="226" x2="192" y2="168" ${st(c, 0.9)}/>` + D.flower(192, 166, 12, c.c("#df4f4b", "hatch"), c.c("#f7d05b", "white"), c, 6);
        s += `<path d="M174,224 L210,224 L202,262 L182,262 Z" fill="${c.c("#fffdf8", "white")}" ${st(c, 0.95)}/>`;
        return s;
      }),
      slot("tp", "桌上茶壺換顏色", 300, 236, 26, "color", "easy", (v, c) => `<circle cx="300" cy="238" r="18" fill="${v === 0 ? c.c("#7ca9d8", "white") : c.c("#f2a6b3", "hatch")}" ${st(c, 0.95)}/><circle cx="300" cy="218" r="5" fill="${c.c("#f7d05b", "dark")}" ${st(c, 0.6)}/><path d="M316,238 L332,226" ${st(c, 1.1)}/>`),
      slot("cupL", "左茶杯冒熱氣/不冒", 252, 248, 18, "missing", "hard", (v, c) => v === 0 ? D.mug(252, 248, 10, c.c("#fffdf8", "white"), c, true) : D.mug(252, 248, 10, c.c("#fffdf8", "white"), c, false)),
      slot("cupR", "右茶杯不見了", 348, 248, 18, "missing", "easy", (v, c) => v === 0 ? D.mug(348, 248, 10, c.c("#f2a6b3", "hatch"), c, false) : ""),
      slot("cc", "桌上蛋糕櫻桃不見", 412, 240, 24, "missing", "medium", (v, c) => D.cupcake(412, 242, 20, c.c("#fffdf6", "white"), c.c("#c89362", "mid"), c, v === 0)),
      slot("crd", "感謝卡片上愛心變星星", 472, 314, 28, "shape", "easy", (v, c) => `<rect x="448" y="294" width="48" height="36" rx="3" fill="${c.c("#fffdf8", "white")}" ${st(c, 0.85)}/>` + (v === 0 ? D.heart(472, 312, 11, c.c("#df4f4b", "hatch"), c) : D.star(472, 312, 12, c.c("#f7d05b", "white"), c))),
      slot("plL", "左邊盆栽葉數不同", 72, 232, 28, "count", "medium", (v, c) => D.potPlant(72, 234, 24, c.c("#c8724b", "mid"), c.c("#64a668", "light"), c, v === 0 ? 3 : 5)),
      slot("plR", "右邊盆栽換花盆顏色", 534, 232, 28, "color", "medium", (v, c) => D.potPlant(534, 234, 24, v === 0 ? c.c("#c8724b", "white") : c.c("#7ca9d8", "hatch"), c.c("#64a668", "light"), c, 4)),
      slot("gft", "桌前禮物盒蝴蝶結不見", 136, 326, 26, "missing", "easy", (v, c) => D.gift(136, 326, 36, 28, c.c("#ef7d88", "light"), c.c("#f7d05b", "dark"), c, v === 0)),
      slot("cat", "地毯上小貓睡著/清醒", 272, 332, 28, "expression", "medium", (v, c) => D.cat(272, 334, 22, c.c("#f2b67d", "light"), c, v === 0 ? "sleep" : "happy")),
      slot("bn", "右下方多一隻小兔", 364, 332, 26, "extra", "easy", (v, c) => v === 1 ? D.bunny(364, 334, 20, c.c("#fffdf6", "white"), c) : ""),
      slot("bnt", "上方多一條小彩旗", 136, 34, 26, "extra", "medium", (v, c) => v === 1 ? D.bunting(62, 26, 198, 26, 4, [c.c("#ef7d88", "hatch"), c.c("#f7d05b", "white")], c) : ""),
      slot("htL", "左牆多一顆愛心", 152, 118, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(152, 118, 10, c.c("#ef7d88", "hatch"), c) : ""),
      slot("stR", "右牆星星不見了", 436, 112, 18, "missing", "hard", (v, c) => v === 0 ? D.star(436, 112, 11, c.c("#f7d05b", "white"), c) : ""),
      slot("bf", "花瓶旁蝴蝶顏色不同", 142, 178, 20, "color", "hard", (v, c) => D.butterfly(142, 178, 11, v === 0 ? c.c("#f7d05b", "white") : c.c("#9c7ec4", "hatch"), c)),
      slot("sp", "茶壺上方多閃亮點", 300, 198, 18, "extra", "hard", (v, c) => v === 1 ? D.sparkle(300, 198, 10, c.c("#f7d05b", "hatch"), c) : ""),
      slot("flL", "左下地面多一朵小花", 46, 344, 20, "extra", "hard", (v, c) => v === 1 ? D.flower(46, 344, 10, c.c("#f28fa2", "hatch"), c.c("#f7c948", "dark"), c) : ""),
      slot("flR", "右下地面多一顆糖果", 554, 346, 20, "extra", "hard", (v, c) => v === 1 ? `<circle cx="554" cy="346" r="10" fill="${c.c("#f7d05b", "hatch")}" ${st(c, 0.8)}/>` : "")
    ]
  });

  /* 10. 除夕・廟口市集 */
  registerScene({
    id: "fest-market",
    cat: "fest",
    name: "除夕・廟口市集",
    sub: "牌樓、燈串與攤位",
    trivia: "台灣許多老街與廟口在過年前都會掛滿紅燈籠、辦年貨市集，非常熱鬧有人情味。",
    chat: "您以前去廟口拜拜或逛市集時，最喜歡買什麼小吃？",
    bg(ctx) {
      return `
        <rect x="0" y="0" width="600" height="232" fill="${ctx.bg("#3d4d73")}"/>
        <rect x="0" y="232" width="600" height="148" fill="${ctx.bg("#d9ccb8")}"/>
        <!-- Temple arch -->
        <rect x="190" y="138" width="20" height="114" fill="${ctx.c("#c84d48", "hatch-soft")}" ${st(ctx)}/>
        <rect x="390" y="138" width="20" height="114" fill="${ctx.c("#c84d48", "hatch-soft")}" ${st(ctx)}/>
        <path d="M148,136 Q300,104 452,136 L432,150 Q300,126 168,150 Z" fill="${ctx.c("#e6a23c", "mid")}" ${st(ctx)}/>
        <rect x="248" y="142" width="104" height="28" rx="3" fill="${ctx.c("#df4f4b", "dark")}" ${st(ctx)}/>
        <!-- Side stalls -->
        <rect x="36" y="242" width="128" height="84" fill="${ctx.c("#f2e4cc", "light")}" ${st(ctx)}/>
        <polygon points="24,242 100,206 176,242" fill="${ctx.c("#df4f4b", "hatch-soft")}" ${st(ctx)}/>
        <rect x="436" y="242" width="128" height="84" fill="${ctx.c("#f2e4cc", "light")}" ${st(ctx)}/>
        <polygon points="424,242 500,206 576,242" fill="${ctx.c("#4a82c4", "hatch-soft")}" ${st(ctx)}/>
      `;
    },
    slots: [
      slot("moon", "滿月變成彎月", 92, 54, 28, "shape", "easy", (v, c) => v === 0 ? `<circle cx="92" cy="54" r="22" fill="${c.c("#fbe38e", "white")}" ${st(c)}/>` : D.crescent(92, 54, 22, c.c("#fbe38e", "hatch"), c)),
      slot("cl1", "左空雲朵不見了", 184, 58, 24, "missing", "easy", (v, c) => v === 0 ? D.cloud(184, 58, 15, c.c("#dbe4f0", "white"), c) : ""),
      slot("st1", "中空星星數量不同", 300, 48, 26, "count", "medium", (v, c) => D.star(286, 46, 9, c.c("#fbe38e", "white"), c) + (v === 0 ? D.star(314, 52, 8, c.c("#fbe38e", "hatch"), c) : "")),
      slot("st2", "右空多一顆亮星", 422, 54, 22, "extra", "medium", (v, c) => v === 1 ? D.sparkle(422, 54, 12, c.c("#fbe38e", "hatch"), c) : ""),
      slot("ln1", "右上燈籠顏色不同", 516, 62, 26, "color", "easy", (v, c) => D.lantern(516, 62, 18, v === 0 ? c.c("#df4f4b", "white") : c.c("#f7d05b", "hatch"), c, true)),
      slot("plg", "牌樓匾額文字/圖案不同", 300, 156, 28, "shape", "easy", (v, c) => v === 0 ? `<text x="300" y="162" text-anchor="middle" font-size="14" font-weight="700" fill="${c.c("#fbe38e", "white")}">平安</text>` : D.star(300, 156, 9, c.c("#fbe38e", "white"), c)),
      slot("lnL", "左柱燈籠流蘇不見", 224, 178, 22, "missing", "medium", (v, c) => D.lantern(224, 176, 13, c.c("#df4f4b", "hatch"), c, v === 0)),
      slot("lnR", "右柱燈籠不見了", 376, 178, 22, "missing", "easy", (v, c) => v === 0 ? D.lantern(376, 176, 13, c.c("#f7d05b", "white"), c, true) : ""),
      slot("bnt", "牌樓上方彩旗不見", 300, 98, 30, "missing", "medium", (v, c) => v === 0 ? D.bunting(212, 92, 388, 92, 5, [c.c("#df4f4b", "hatch"), c.c("#f7d05b", "white")], c) : ""),
      slot("stL1", "左攤燈泡多一顆", 100, 262, 24, "count", "medium", (v, c) => `<circle cx="78" cy="260" r="6" fill="${c.c("#fbe38e", "white")}" ${st(c, 0.6)}/><circle cx="122" cy="260" r="6" fill="${c.c("#fbe38e", "white")}" ${st(c, 0.6)}/>` + (v === 1 ? `<circle cx="100" cy="260" r="6" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.6)}/>` : "")),
      slot("stR1", "右攤蛋糕櫻桃不見", 500, 286, 22, "missing", "hard", (v, c) => D.cupcake(500, 288, 18, c.c("#fff", "white"), c.c("#d99c52", "mid"), c, v === 0)),
      slot("stL2", "左攤茶杯顏色不同", 78, 294, 20, "color", "hard", (v, c) => D.mug(78, 294, 10, v === 0 ? c.c("#f7d05b", "white") : c.c("#7ca9d8", "hatch"), c, true)),
      slot("stL3", "左攤多一碗湯圓", 126, 298, 20, "extra", "medium", (v, c) => v === 1 ? `<path d="M110,296 C110,312 142,312 142,296 Z" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.7)}/>` : ""),
      slot("stR2", "右攤多一顆小愛心牌", 464, 296, 18, "extra", "hard", (v, c) => v === 1 ? D.heart(464, 296, 9, c.c("#ef7d88", "hatch"), c) : ""),
      slot("stR3", "右攤氣球變色", 542, 188, 24, "color", "easy", (v, c) => D.balloon(542, 182, 16, v === 0 ? c.c("#f28fa2", "white") : c.c("#77b887", "hatch"), c, 40)),
      slot("dog", "牌樓下小貓出現/消失", 300, 242, 24, "missing", "easy", (v, c) => v === 0 ? D.cat(300, 244, 18, c.c("#f2b67d", "light"), c) : ""),
      slot("bn", "中央前方小熊眼睛閉起來", 252, 326, 26, "expression", "medium", (v, c) => v === 0 ? D.bear(252, 328, 20, c.c("#c79362", "mid"), c) : D.bunny(252, 328, 20, c.c("#fffdf6", "white"), c)),
      slot("gft", "右下地面多一個禮物", 364, 328, 24, "extra", "easy", (v, c) => v === 1 ? D.gift(364, 328, 30, 24, c.c("#df4f4b", "hatch"), c.c("#f7d05b", "white"), c, true) : ""),
      slot("fl1", "左下地面多一朵花", 72, 352, 20, "extra", "hard", (v, c) => v === 1 ? D.flower(72, 352, 10, c.c("#f28fa2", "hatch"), c.c("#f7c948", "dark"), c) : ""),
      slot("fl2", "右下盆栽葉數不同", 538, 344, 24, "count", "hard", (v, c) => D.potPlant(538, 344, 18, c.c("#c8724b", "mid"), c.c("#64a668", "light"), c, v === 0 ? 3 : 5)),
      slot("blL", "左攤頂多一顆氣球", 44, 188, 24, "extra", "easy", (v, c) => v === 1 ? D.balloon(44, 182, 15, c.c("#f7d05b", "hatch"), c, 36) : ""),
      slot("fc", "右柱鞭炮少一節", 412, 198, 20, "count", "hard", (v, c) => `<rect x="404" y="182" width="14" height="8" rx="1" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.6)}/><rect x="404" y="194" width="14" height="8" rx="1" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.6)}/>` + (v === 0 ? `<rect x="404" y="206" width="14" height="8" rx="1" fill="${c.c("#df4f4b", "hatch")}" ${st(c, 0.6)}/>` : "")),
      slot("bird", "左空多一隻小鳥", 136, 118, 20, "extra", "medium", (v, c) => v === 1 ? D.bird(136, 118, 11, c.c("#f7d05b", "mid"), c, 1) : ""),
      slot("ing", "中間石板多一個金元寶", 308, 346, 20, "extra", "hard", (v, c) => v === 1 ? `<path d="M292,348 C292,334 324,334 324,348 L316,356 L300,356 Z" fill="${c.c("#f4c44e", "hatch")}" ${st(c, 0.7)}/>` : "")
    ]
  });
})();
