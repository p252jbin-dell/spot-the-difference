/* SVG Worksheet & Thumbnail Renderer (A4 Portrait / Landscape + 2-up / 4-up Answer Key Sheets) */
(function () {
  "use strict";
  const STD = (window.STD = window.STD || {});
  const { W, H, esc, makeCtx, patternDefs, renderSceneContent, selectDiffs } = STD;

  let uidCounter = 1;
  function nextPrefix() {
    return "pat" + (uidCounter++);
  }

  /* Render crisp thumbnail SVG for hero cards and catalog tiles */
  STD.renderThumbSVG = function (scene, style) {
    const pfx = nextPrefix();
    const ctx = makeCtx(style || "color", "medium", pfx);
    const body = renderSceneContent(scene, ctx, null, "thumb");
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(scene.name)}">
      ${patternDefs(pfx)}
      ${body}
    </svg>`;
  };

  /* Build diff overlay circles (answer key or user-found rings) */
  function buildOverlay(diffs, opts) {
    const showAns = !!opts.showAnswer;
    const foundSet = opts.foundSet || null;
    const interactive = !!opts.interactive;
    let out = "";

    for (const d of diffs) {
      const s = d.slot;
      const isFound = foundSet && foundSet.has(s.id);
      if (showAns || isFound) {
        const strokeCol = "#d2323f";
        const fillOp = showAns ? "0.10" : "0.14";
        out += `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="${strokeCol}" fill-opacity="${fillOp}" stroke="${strokeCol}" stroke-width="${showAns ? 3.8 : 4.2}"/>`;
        // Crisp numbered badge
        const bx = Math.max(16, Math.min(W - 16, s.x + s.r * 0.68));
        const by = Math.max(16, Math.min(H - 16, s.y - s.r * 0.68));
        out += `<circle cx="${bx}" cy="${by}" r="13.5" fill="${strokeCol}" stroke="#fff" stroke-width="2.4"/>`;
        out += `<text x="${bx}" y="${by + 5}" text-anchor="middle" font-family="Noto Sans TC, sans-serif" font-size="13.5" font-weight="700" fill="#fff">${d.num}</text>`;
      }
      if (interactive) {
        out += `<circle class="spot-hit" data-slot-id="${esc(s.id)}" cx="${s.x}" cy="${s.y}" r="${Math.max(24, s.r + 4)}" fill="#000" fill-opacity="0"/>`;
      }
    }
    return out;
  }

  /* Helper to wrap text into simple lines for SVG */
  function fitText(text, maxChars) {
    const s = String(text || "");
    return s.length > maxChars ? s.slice(0, maxChars - 1) + "…" : s;
  }

  const DIFF_LABELS = { easy: "輕鬆", normal: "普通", hard: "挑戰" };
  const STYLE_LABELS = { color: "彩色溫馨", pastel: "柔和粉彩", bw: "黑白著色" };

  /* Render a full A4 worksheet SVG */
  STD.renderSheetSVG = function (scene, settings, seed, options) {
    const opts = options || {};
    const pfx = nextPrefix();
    const isLand = settings.layout === "landscape";
    const SW = isLand ? 1123 : 794;
    const SH = isLand ? 794 : 1123;
    const padX = 44;

    const diffCount = Number(settings.diffCount) || 10;
    const diffData = opts.diffData || selectDiffs(scene, diffCount, settings.difficulty, seed);
    const { diffs, activeMap } = diffData;

    const ctx = makeCtx(settings.style, settings.stroke, pfx);
    const imgA = renderSceneContent(scene, ctx, activeMap, "a");
    const imgB = renderSceneContent(scene, ctx, activeMap, "b");
    const overlay = buildOverlay(diffs, {
      showAnswer: opts.showAnswer,
      foundSet: opts.foundSet,
      interactive: opts.interactive
    });

    const catObj = STD.CATEGORIES.find((c) => c.id === scene.cat);
    const catName = catObj ? catObj.name : "";
    const diffLabel = DIFF_LABELS[settings.difficulty] || "普通";
    const styleLabel = STYLE_LABELS[settings.style] || "";
    const ansTag = opts.showAnswer ? "（解答）" : "";
    const actualCount = diffs.length;

    let parts = "";
    parts += `<rect x="0" y="0" width="${SW}" height="${SH}" fill="#ffffff"/>`;

    /* Subtle paper border frame */
    parts += `<rect x="18" y="18" width="${SW - 36}" height="${SH - 36}" rx="4" fill="none" stroke="#e2dbd0" stroke-width="1"/>`;

    /* Header */
    let curY = isLand ? 58 : 66;
    if (settings.showTitle) {
      parts += `<text x="${padX}" y="${curY}" font-family="LXGW WenKai TC, BiauKai, serif" font-size="${isLand ? 31 : 34}" font-weight="700" fill="#2a2622">${esc(scene.name)}${ansTag}</text>`;
      parts += `<text x="${SW - padX}" y="${curY - 12}" text-anchor="end" font-family="Noto Sans TC, sans-serif" font-size="13.5" font-weight="700" fill="${catObj ? catObj.color : "#666"}">${esc(catName)}・${actualCount} 個不同・難度 ${esc(diffLabel)}</text>`;
      parts += `<text x="${SW - padX}" y="${curY + 8}" text-anchor="end" font-family="Noto Sans TC, sans-serif" font-size="11.5" fill="#7a7066">${esc(styleLabel)}・編號 ${seed}</text>`;
      curY += 16;
      parts += `<line x1="${padX}" y1="${curY}" x2="${SW - padX}" y2="${curY}" stroke="#2a2622" stroke-width="2"/>`;
      curY += 26;
    } else {
      curY += 4;
      parts += `<text x="${SW - padX}" y="${curY - 8}" text-anchor="end" font-family="Noto Sans TC, sans-serif" font-size="12" fill="#7a7066">共 ${actualCount} 個不同・編號 ${seed}</text>`;
      curY += 12;
    }

    const instrText = opts.showAnswer
      ? `解答已標示出全部 ${actualCount} 個不同之處，紅圈編號與下方說明一一對應。`
      : `請仔細比對${isLand ? "左右" : "上下"}兩張圖，圈出 ${actualCount} 個不同的地方！`;
    parts += `<text x="${padX}" y="${curY}" font-family="Noto Sans TC, sans-serif" font-size="15" fill="#4f463d">${esc(instrText)}</text>`;
    curY += 18;

    /* Footer height calculation */
    const hasChecklist = !!settings.showChecklist;
    const hasTrivia = !!settings.showTrivia;
    const hasChat = !!settings.showChat;
    const hasMeta = !!settings.showMeta;

    let footerH = 24;
    if (hasChecklist) {
      if (opts.showAnswer) {
        const cols = isLand ? 4 : 3;
        const rows = Math.ceil(actualCount / cols);
        footerH += rows * 21 + 30;
      } else {
        footerH += actualCount > 10 ? 70 : 44;
      }
    }
    if (hasTrivia) footerH += 26;
    if (hasChat) footerH += 26;
    if (hasMeta) footerH += 34;

    const availH = SH - curY - footerH - 22;
    const availW = SW - padX * 2;

    /* Compute exact image box placements (keeping 600:380 ratio) */
    let boxW, boxH, aX, aY, bX, bY;
    const gap = isLand ? 24 : 26;
    const ratio = W / H;

    if (isLand) {
      const maxW = (availW - gap) / 2;
      const maxH = availH - 20;
      if (maxW / maxH > ratio) {
        boxH = maxH;
        boxW = boxH * ratio;
      } else {
        boxW = maxW;
        boxH = boxW / ratio;
      }
      const totalW = boxW * 2 + gap;
      aX = (SW - totalW) / 2;
      bX = aX + boxW + gap;
      aY = curY + Math.max(14, (availH - boxH) / 2);
      bY = aY;
    } else {
      const maxW = availW;
      const maxH = (availH - gap - 22) / 2;
      if (maxW / maxH > ratio) {
        boxH = maxH;
        boxW = boxH * ratio;
      } else {
        boxW = maxW;
        boxH = boxW / ratio;
      }
      const totalH = boxH * 2 + gap + 18;
      aX = (SW - boxW) / 2;
      bX = aX;
      aY = curY + 14 + Math.max(0, (availH - totalH) / 2);
      bY = aY + boxH + gap + 16;
    }

    const labelA = isLand ? "圖 A（左圖）" : "圖 A（上圖）";
    const labelB = isLand ? "圖 B（右圖）" : "圖 B（下圖）";

    /* Image A */
    parts += `<text x="${aX + 2}" y="${aY - 6}" font-family="Noto Sans TC, sans-serif" font-size="12.5" font-weight="700" fill="#5b5248">${labelA}</text>`;
    parts += `<svg x="${aX.toFixed(1)}" y="${aY.toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH.toFixed(1)}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
      <rect x="0" y="0" width="${W}" height="${H}" fill="#fff"/>
      ${imgA}
      ${overlay}
    </svg>`;
    parts += `<rect x="${aX.toFixed(1)}" y="${aY.toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH.toFixed(1)}" rx="6" fill="none" stroke="#2a2622" stroke-width="2.2"/>`;

    /* Image B */
    parts += `<text x="${bX + 2}" y="${bY - 6}" font-family="Noto Sans TC, sans-serif" font-size="12.5" font-weight="700" fill="#5b5248">${labelB}</text>`;
    parts += `<svg x="${bX.toFixed(1)}" y="${bY.toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH.toFixed(1)}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
      <rect x="0" y="0" width="${W}" height="${H}" fill="#fff"/>
      ${imgB}
      ${overlay}
    </svg>`;
    parts += `<rect x="${bX.toFixed(1)}" y="${bY.toFixed(1)}" width="${boxW.toFixed(1)}" height="${boxH.toFixed(1)}" rx="6" fill="none" stroke="#2a2622" stroke-width="2.2"/>`;

    /* Footer */
    let fY = SH - footerH - 12;

    if (hasChecklist) {
      if (opts.showAnswer) {
        parts += `<text x="${padX}" y="${fY + 12}" font-family="Noto Sans TC, sans-serif" font-size="13" font-weight="700" fill="#d2323f">差異解答對照（共 ${actualCount} 處）：</text>`;
        const cols = isLand ? 4 : 3;
        const colW = (SW - padX * 2) / cols;
        diffs.forEach((d, i) => {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const tx = padX + col * colW;
          const ty = fY + 33 + row * 21;
          parts += `<circle cx="${tx + 8}" cy="${ty - 4.5}" r="8" fill="#d2323f"/>`;
          parts += `<text x="${tx + 8}" y="${ty - 0.5}" text-anchor="middle" font-family="Noto Sans TC, sans-serif" font-size="10.5" font-weight="700" fill="#fff">${d.num}</text>`;
          parts += `<text x="${tx + 21}" y="${ty}" font-family="Noto Sans TC, sans-serif" font-size="12" fill="#3a342e">${esc(fitText(d.slot.name, isLand ? 16 : 14))}</text>`;
        });
        const rows = Math.ceil(actualCount / cols);
        fY += rows * 21 + 30;
      } else {
        parts += `<text x="${padX}" y="${fY + 12}" font-family="Noto Sans TC, sans-serif" font-size="13" font-weight="700" fill="#3a342e">找到幾個就打勾吧：</text>`;
        const perRow = 10;
        const boxSize = 16;
        const startX = padX + 132;
        const stepX = (SW - padX - startX) / perRow;
        for (let i = 0; i < actualCount; i++) {
          const r = Math.floor(i / perRow);
          const cIdx = i % perRow;
          const bx = startX + cIdx * stepX;
          const by = fY + r * 26;
          parts += `<rect x="${bx.toFixed(1)}" y="${by}" width="${boxSize}" height="${boxSize}" rx="3" fill="#fff" stroke="#7a7066" stroke-width="1.3"/>`;
          parts += `<text x="${(bx + boxSize + 5).toFixed(1)}" y="${by + 13}" font-family="Noto Sans TC, sans-serif" font-size="13" fill="#4f463d">${i + 1}</text>`;
        }
        fY += actualCount > 10 ? 70 : 44;
      }
    }

    if (hasTrivia) {
      parts += `<text x="${padX}" y="${fY + 12}" font-family="Noto Sans TC, sans-serif" font-size="13" fill="#3a342e"><tspan font-weight="700">小知識：</tspan>${esc(scene.trivia)}</text>`;
      fY += 26;
    }

    if (hasChat) {
      parts += `<text x="${padX}" y="${fY + 12}" font-family="Noto Sans TC, sans-serif" font-size="13" fill="#3a342e"><tspan font-weight="700">聊一聊：</tspan>${esc(scene.chat)}</text>`;
      fY += 26;
    }

    if (hasMeta) {
      const mY = fY + 18;
      parts += `<line x1="${padX}" y1="${fY - 2}" x2="${SW - padX}" y2="${fY - 2}" stroke="#d9d0c0" stroke-width="1"/>`;
      parts += `<text x="${padX}" y="${mY}" font-family="Noto Sans TC, sans-serif" font-size="14" fill="#3a342e">姓名 ______________　　日期 ______________　　找到 ____ / ${actualCount}　　用時 ____ 分</text>`;
    }

    const svgClass = opts.interactive ? "sheet-svg" : "sheet-svg static";
    return `<svg class="${svgClass}" viewBox="0 0 ${SW} ${SH}" width="${SW}" height="${SH}" xmlns="http://www.w3.org/2000/svg" data-layout="${settings.layout}">
      ${patternDefs(pfx)}
      ${parts}
    </svg>`;
  };

  /* Render multi-up Answer Key A4 Portrait page (2-up or 4-up) */
  STD.renderAnswerKeyPageSVG = function (items, settings, perPage, pageIdx, totalAnsPages) {
    const SW = 794;
    const SH = 1123;
    const padX = 40;
    const pfx = nextPrefix();
    const ctx = makeCtx(settings.style, settings.stroke, pfx);

    const cols = perPage === 4 ? 2 : 1;
    const rows = perPage === 4 ? 2 : 2;
    const gapX = 20;
    const gapY = 20;
    const topY = 82;
    const cellW = (SW - padX * 2 - gapX * (cols - 1)) / cols;
    const cellH = (SH - topY - 40 - gapY * (rows - 1)) / rows;

    let parts = `<rect x="0" y="0" width="${SW}" height="${SH}" fill="#ffffff"/>`;
    parts += `<text x="${padX}" y="52" font-family="LXGW WenKai TC, serif" font-size="28" font-weight="700" fill="#d2323f">解答頁（${pageIdx + 1} / ${totalAnsPages}）</text>`;
    parts += `<text x="${SW - padX}" y="50" text-anchor="end" font-family="Noto Sans TC, sans-serif" font-size="13" fill="#7a7066">雙圖找不同・紅圈標示處即為兩圖差異</text>`;
    parts += `<line x1="${padX}" y1="66" x2="${SW - padX}" y2="66" stroke="#d2323f" stroke-width="1.8"/>`;

    items.forEach((it, idx) => {
      const cIdx = idx % cols;
      const rIdx = Math.floor(idx / cols);
      const x = padX + cIdx * (cellW + gapX);
      const y = topY + rIdx * (cellH + gapY);

      const { diffs, activeMap } = selectDiffs(it.scene, Number(settings.diffCount) || 10, settings.difficulty, it.seed);
      const imgB = renderSceneContent(it.scene, ctx, activeMap, "b");
      const overlay = buildOverlay(diffs, { showAnswer: true });

      parts += `<rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="8" fill="#fffdf8" stroke="#d9d0c0" stroke-width="1.4"/>`;
      parts += `<text x="${x + 12}" y="${y + 24}" font-family="LXGW WenKai TC, serif" font-size="${perPage === 4 ? 16 : 20}" font-weight="700" fill="#2a2622">${esc(it.label || it.scene.name)}（${diffs.length} 處）</text>`;
      parts += `<text x="${x + cellW - 12}" y="${y + 23}" text-anchor="end" font-family="Noto Sans TC, sans-serif" font-size="11" fill="#7a7066">編號 ${it.seed}</text>`;

      if (perPage === 4) {
        // Compact 4-up: single overlaid scene + brief text list
        const imgW = cellW - 24;
        const imgH = Math.min(imgW * (H / W), cellH * 0.56);
        const ix = x + (cellW - imgW) / 2;
        const iy = y + 34;
        parts += `<svg x="${ix}" y="${iy}" width="${imgW}" height="${imgH}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="${W}" height="${H}" fill="#fff"/>
          ${imgB}
          ${overlay}
        </svg>`;
        parts += `<rect x="${ix}" y="${iy}" width="${imgW}" height="${imgH}" rx="4" fill="none" stroke="#2a2622" stroke-width="1.4"/>`;

        const listTop = iy + imgH + 14;
        const listCols = 2;
        const lcW = (cellW - 24) / listCols;
        diffs.forEach((d, di) => {
          const lc = di % listCols;
          const lr = Math.floor(di / listCols);
          const lx = x + 12 + lc * lcW;
          const ly = listTop + lr * 15;
          if (ly < y + cellH - 8) {
            parts += `<text x="${lx}" y="${ly}" font-family="Noto Sans TC, sans-serif" font-size="9.8" fill="#3a342e"><tspan font-weight="700" fill="#d2323f">${d.num}.</tspan> ${esc(fitText(d.slot.name, 12))}</text>`;
          }
        });
      } else {
        // Big 2-up: clear side-by-side image + spacious 2-col description list
        const imgH = cellH * 0.78;
        const imgW = imgH * (W / H);
        const ix = x + 14;
        const iy = y + 38;
        parts += `<svg x="${ix}" y="${iy}" width="${imgW}" height="${imgH}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
          <rect x="0" y="0" width="${W}" height="${H}" fill="#fff"/>
          ${imgB}
          ${overlay}
        </svg>`;
        parts += `<rect x="${ix}" y="${iy}" width="${imgW}" height="${imgH}" rx="5" fill="none" stroke="#2a2622" stroke-width="1.6"/>`;

        const listX = ix + imgW + 18;
        const listW = x + cellW - 12 - listX;
        const useTwoCol = diffs.length > 12;
        const lCols = useTwoCol ? 2 : 1;
        const rowH = useTwoCol ? 26 : 30;
        diffs.forEach((d, di) => {
          const lc = di % lCols;
          const lr = Math.floor(di / lCols);
          const lx = listX + lc * (listW / lCols);
          const ly = iy + 18 + lr * rowH;
          if (ly < y + cellH - 8) {
            parts += `<text x="${lx}" y="${ly}" font-family="Noto Sans TC, sans-serif" font-size="${useTwoCol ? 10.5 : 12.5}" fill="#3a342e"><tspan font-weight="700" fill="#d2323f">${d.num}.</tspan> ${esc(fitText(d.slot.name, useTwoCol ? 10 : 15))}</text>`;
          }
        });
      }
    });

    return `<svg class="sheet-svg static" viewBox="0 0 ${SW} ${SH}" width="${SW}" height="${SH}" xmlns="http://www.w3.org/2000/svg" data-layout="portrait">
      ${patternDefs(pfx)}
      ${parts}
    </svg>`;
  };
})();
