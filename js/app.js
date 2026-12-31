/* Main app state, UI bindings, interactive spot-the-difference play mode, and booklet builder */
(function () {
  "use strict";
  const STD = window.STD;

  const state = {
    currentId: STD.SCENES[0].id,
    currentSeed: STD.randomSeed(),
    showAnswer: false,
    foundSet: new Set(),
    activeTab: "single", // "single" | "booklet"
    selected: [], // array of scene IDs in booklet order
    variations: 1,
    includeAnswerKey: true,
    settings: {
      diffCount: 10,
      style: "color",
      difficulty: "normal",
      layout: "portrait",
      stroke: "medium",
      ansPerPage: 2,
      showTitle: true,
      showChecklist: true,
      showTrivia: true,
      showChat: true,
      showMeta: true
    },
    bookletSeeds: {} // key `${id}-${v}` -> seed
  };

  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function getBookletSeed(sceneId, varIdx) {
    const key = `${sceneId}-${varIdx}`;
    if (!state.bookletSeeds[key]) {
      // Deterministic readable seed from id + varIdx
      let h = 1337 + varIdx * 7919;
      for (let i = 0; i < sceneId.length; i++) h = ((h * 31) + sceneId.charCodeAt(i)) >>> 0;
      state.bookletSeeds[key] = 10000 + (h % 89999);
    }
    return state.bookletSeeds[key];
  }

  /* Build hero preview thumbnails */
  function renderHeroes() {
    const picks = {
      fest: "fest-newyear",
      life: "life-breakfast",
      toon: "toon-space"
    };
    Object.entries(picks).forEach(([cat, id]) => {
      const el = document.getElementById("hero-" + cat);
      if (el) el.innerHTML = STD.renderThumbSVG(STD.getScene(id), "color");
    });
  }

  /* Render categorized scene library */
  function renderCatalog() {
    const root = document.getElementById("catalog");
    let html = "";
    for (const cat of STD.CATEGORIES) {
      const scenes = STD.SCENES.filter((s) => s.cat === cat.id);
      const allSelected = scenes.length > 0 && scenes.every((s) => state.selected.includes(s.id));
      html += `<section class="cat-section ${cat.id}" id="cat-${cat.id}">
        <div class="cat-head">
          <h3 class="cat-title">
            <span class="cat-badge"></span>
            ${STD.esc(cat.name)}
            <span class="cat-desc">${scenes.length} 個場景</span>
          </h3>
          <button class="btn ghost sm" type="button" data-select-cat="${cat.id}">
            ${allSelected ? "取消整組" : "整組勾選"}
          </button>
        </div>
        <div class="tile-grid">`;
      for (const s of scenes) {
        const isActive = s.id === state.currentId;
        const isChecked = state.selected.includes(s.id);
        html += `<div class="tile ${isActive ? "active" : ""}" data-scene="${s.id}" role="button" tabindex="0" aria-label="預覽 ${STD.esc(s.name)}">
          <div class="tile-svg">${STD.renderThumbSVG(s, state.settings.style)}</div>
          <div class="tile-name">${STD.esc(s.name)}</div>
          <div class="tile-sub">${STD.esc(s.sub)}</div>
          <button class="tile-chk ${isChecked ? "checked" : ""}" type="button" data-toggle-sel="${s.id}" aria-label="把 ${STD.esc(s.name)} 加入一本" title="${isChecked ? "從整本移除" : "加入整本"}">
            ${isChecked ? "✓" : ""}
          </button>
        </div>`;
      }
      html += `</div></section>`;
    }
    root.innerHTML = html;
  }

  /* Update tile active/checked classes without re-rendering all SVGs */
  function syncCatalogStates() {
    document.querySelectorAll(".tile[data-scene]").forEach((tile) => {
      const id = tile.getAttribute("data-scene");
      tile.classList.toggle("active", id === state.currentId);
      const chk = tile.querySelector(".tile-chk");
      const checked = state.selected.includes(id);
      if (chk) {
        chk.classList.toggle("checked", checked);
        chk.textContent = checked ? "✓" : "";
      }
    });
    for (const cat of STD.CATEGORIES) {
      const scenes = STD.SCENES.filter((s) => s.cat === cat.id);
      const allSel = scenes.length > 0 && scenes.every((s) => state.selected.includes(s.id));
      const btn = document.querySelector(`[data-select-cat="${cat.id}"]`);
      if (btn) btn.textContent = allSel ? "取消整組" : "整組勾選";
    }
  }

  /* Build booklet pages array */
  function buildBookletPages() {
    const items = [];
    state.selected.forEach((id) => {
      const scene = STD.getScene(id);
      for (let v = 0; v < state.variations; v++) {
        const seed = getBookletSeed(id, v);
        const label = state.variations > 1 ? `${scene.name} #${v + 1}` : scene.name;
        items.push({ scene, seed, label });
      }
    });

    const pages = items.map((it) => ({
      layout: state.settings.layout,
      caption: `${it.label}（${state.settings.diffCount} 個不同・編號 ${it.seed}）`,
      svg: STD.renderSheetSVG(it.scene, state.settings, it.seed, {
        showAnswer: false,
        interactive: false
      })
    }));

    if (state.includeAnswerKey && items.length > 0) {
      const perPage = Number(state.settings.ansPerPage) || 2;
      const totalAns = Math.ceil(items.length / perPage);
      for (let p = 0; p < totalAns; p++) {
        const chunk = items.slice(p * perPage, (p + 1) * perPage);
        pages.push({
          layout: "portrait",
          caption: `解答頁 ${p + 1} / ${totalAns}`,
          svg: STD.renderAnswerKeyPageSVG(chunk, state.settings, perPage, p, totalAns)
        });
      }
    }
    return { items, pages };
  }

  /* Render single preview sheet + live status note */
  function renderPreview() {
    const scene = STD.getScene(state.currentId);
    const diffCount = Number(state.settings.diffCount) || 10;
    const diffData = STD.selectDiffs(scene, diffCount, state.settings.difficulty, state.currentSeed);
    const actualCount = diffData.diffs.length;

    const svg = STD.renderSheetSVG(scene, state.settings, state.currentSeed, {
      diffData,
      showAnswer: state.showAnswer,
      foundSet: state.foundSet,
      interactive: true
    });

    document.getElementById("sheet-preview").innerHTML = svg;

    // Bind interactive click-to-spot hits on both Image A and Image B
    document.querySelectorAll("#sheet-preview .spot-hit").forEach((hit) => {
      hit.addEventListener("click", () => {
        const slotId = hit.getAttribute("data-slot-id");
        if (!slotId) return;
        if (state.foundSet.has(slotId)) {
          state.foundSet.delete(slotId);
        } else {
          state.foundSet.add(slotId);
          if (state.foundSet.size === actualCount) {
            toast(`太棒了！你找到全部 ${actualCount} 個不同的地方！`);
          }
        }
        renderPreview();
      });
    });

    // Update live note
    const diffText = { easy: "輕鬆", normal: "普通", hard: "挑戰" }[state.settings.difficulty] || "普通";
    const styleText = { color: "彩色溫馨", pastel: "柔和粉彩", bw: "黑白著色" }[state.settings.style] || "";
    const layoutText = state.settings.layout === "landscape" ? "A4橫式左右對照" : "A4直式上下對照";
    document.getElementById("live-note").innerHTML =
      `<strong>${STD.esc(scene.name)}</strong>　共有 <strong>${actualCount}</strong> 個不同・${styleText}・${diffText}・${layoutText}・編號 <strong>${state.currentSeed}</strong>`;

    document.getElementById("found-count").textContent = String(state.foundSet.size);
    document.getElementById("total-diff-count").textContent = String(actualCount);

    const ansBtn = document.getElementById("btn-toggle-ans");
    ansBtn.textContent = state.showAnswer ? "收起解答" : "看解答";
    ansBtn.classList.toggle("on-ans", state.showAnswer);
  }

  /* Update booklet counts & inline list */
  function renderBookletMeta() {
    const selCount = state.selected.length;
    const totalSheets = selCount * state.variations;
    const perPage = Number(state.settings.ansPerPage) || 2;
    const ansPages = state.includeAnswerKey && totalSheets > 0 ? Math.ceil(totalSheets / perPage) : 0;
    const totalPages = totalSheets + ansPages;

    document.getElementById("lib-sel-count").textContent = String(selCount);
    document.getElementById("tab-sel-count").textContent = String(selCount);
    document.getElementById("bk-count").textContent = String(totalSheets);
    document.getElementById("bk-pages").textContent = String(totalPages);

    document.getElementById("bk-ans-per-page-wrap").style.opacity = state.includeAnswerKey ? "1" : "0.45";

    if (state.activeTab === "booklet") {
      const list = document.getElementById("pvlist");
      if (selCount === 0) {
        list.innerHTML = `<div class="empty-state">尚未勾選場景。<br/>點左邊圖卡右上角的圓圈，或按「整組勾選」，就能把多張找不同組裝成一本！</div>`;
      } else {
        const { pages } = buildBookletPages();
        list.innerHTML = pages
          .map((p, i) => `<div class="pv-item">${p.svg}<div class="pv-item-cap">第 ${i + 1} 頁・${STD.esc(p.caption)}</div></div>`)
          .join("");
      }
    }
  }

  function switchTab(tab) {
    state.activeTab = tab;
    document.getElementById("tab-single").classList.toggle("active", tab === "single");
    document.getElementById("tab-booklet").classList.toggle("active", tab === "booklet");
    document.getElementById("view-single").classList.toggle("hidden", tab !== "single");
    document.getElementById("view-booklet").classList.toggle("hidden", tab !== "booklet");
    renderBookletMeta();
  }

  function openModal() {
    if (state.selected.length === 0) {
      toast("請先在左邊勾選至少 1 個場景（點圖卡右上角圓圈）");
      return;
    }
    const { pages } = buildBookletPages();
    document.getElementById("all-title").textContent = `預覽整本（共 ${pages.length} 頁）`;
    document.getElementById("all-grid").innerHTML = pages
      .map((p, i) => `<div class="all-card">${p.svg}<div class="cap">第 ${i + 1} 頁・${STD.esc(p.caption)}</div></div>`)
      .join("");
    document.getElementById("all").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("all").classList.add("hidden");
  }

  function singleFilename(ext) {
    const scene = STD.getScene(state.currentId);
    const ans = state.showAnswer ? "_解答" : "";
    return `雙圖找不同_${scene.name}_${state.settings.diffCount}個不同${ans}.${ext}`;
  }

  function bookletFilename(ext) {
    return `雙圖找不同_整本_${state.selected.length}場景_${state.settings.diffCount}個不同.${ext}`;
  }

  function getSinglePagePayload() {
    const scene = STD.getScene(state.currentId);
    const svg = STD.renderSheetSVG(scene, state.settings, state.currentSeed, {
      showAnswer: state.showAnswer,
      interactive: false
    });
    return [{ layout: state.settings.layout, svg }];
  }

  /* Bind events */
  function init() {
    // Default pre-select 2 cute sample scenes so users immediately see booklet ready
    state.selected = ["fest-newyear", "life-breakfast"];

    renderHeroes();
    renderCatalog();
    renderPreview();
    renderBookletMeta();

    // Hero card jump
    document.querySelectorAll(".hero-card[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-jump");
        const target = document.getElementById("cat-" + cat);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // Catalog delegation
    document.getElementById("catalog").addEventListener("click", (e) => {
      const catBtn = e.target.closest("[data-select-cat]");
      if (catBtn) {
        const catId = catBtn.getAttribute("data-select-cat");
        const ids = STD.SCENES.filter((s) => s.cat === catId).map((s) => s.id);
        const allSel = ids.every((id) => state.selected.includes(id));
        if (allSel) {
          state.selected = state.selected.filter((id) => !ids.includes(id));
        } else {
          ids.forEach((id) => {
            if (!state.selected.includes(id)) state.selected.push(id);
          });
        }
        syncCatalogStates();
        renderBookletMeta();
        return;
      }

      const chkBtn = e.target.closest("[data-toggle-sel]");
      if (chkBtn) {
        e.stopPropagation();
        const id = chkBtn.getAttribute("data-toggle-sel");
        if (state.selected.includes(id)) {
          state.selected = state.selected.filter((x) => x !== id);
        } else {
          state.selected.push(id);
        }
        syncCatalogStates();
        renderBookletMeta();
        return;
      }

      const tile = e.target.closest(".tile[data-scene]");
      if (tile) {
        state.currentId = tile.getAttribute("data-scene");
        state.currentSeed = STD.randomSeed();
        state.foundSet.clear();
        state.showAnswer = false;
        syncCatalogStates();
        switchTab("single");
        renderPreview();
      }
    });

    // Tabs
    document.getElementById("tab-single").addEventListener("click", () => switchTab("single"));
    document.getElementById("tab-booklet").addEventListener("click", () => switchTab("booklet"));

    // Library top actions
    document.getElementById("btn-open-all").addEventListener("click", openModal);
    document.getElementById("btn-clear-sel").addEventListener("click", () => {
      state.selected = [];
      syncCatalogStates();
      renderBookletMeta();
      toast("已清除全部勾選");
    });

    // Single sheet actions
    document.getElementById("btn-reset-play").addEventListener("click", () => {
      state.foundSet.clear();
      renderPreview();
    });
    document.getElementById("btn-shuffle").addEventListener("click", () => {
      state.currentSeed = STD.randomSeed();
      state.foundSet.clear();
      renderPreview();
    });
    document.getElementById("btn-toggle-ans").addEventListener("click", () => {
      state.showAnswer = !state.showAnswer;
      renderPreview();
    });
    document.getElementById("btn-print-one").addEventListener("click", () => {
      STD.printPages(getSinglePagePayload(), toast);
    });
    document.getElementById("btn-pdf-one").addEventListener("click", () => {
      STD.exportPDF(getSinglePagePayload(), singleFilename("pdf"), toast);
    });
    document.getElementById("btn-ppt-one").addEventListener("click", () => {
      STD.exportPPT(getSinglePagePayload(), singleFilename("pptx"), toast);
    });
    document.getElementById("btn-png-one").addEventListener("click", () => {
      const payload = getSinglePagePayload();
      STD.exportPNG(payload[0].svg, singleFilename("png"), toast);
    });

    // Segmented settings
    document.querySelectorAll(".seg[data-setting]").forEach((seg) => {
      const key = seg.getAttribute("data-setting");
      seg.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-val]");
        if (!btn) return;
        const val = btn.getAttribute("data-val");
        seg.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === btn));
        state.settings[key] = key === "diffCount" || key === "ansPerPage" ? Number(val) : val;
        if (key === "diffCount" || key === "difficulty") {
          state.foundSet.clear();
        }
        if (key === "style") {
          renderCatalog();
        }
        renderPreview();
        renderBookletMeta();
      });
    });

    // Checkboxes
    document.querySelectorAll("input[data-check]").forEach((chk) => {
      chk.addEventListener("change", () => {
        state.settings[chk.getAttribute("data-check")] = chk.checked;
        renderPreview();
        renderBookletMeta();
      });
    });

    // Booklet settings
    document.getElementById("bk-vars").addEventListener("change", (e) => {
      state.variations = Number(e.target.value) || 1;
      renderBookletMeta();
    });
    document.getElementById("bk-ans").addEventListener("change", (e) => {
      state.includeAnswerKey = e.target.checked;
      renderBookletMeta();
    });

    // Booklet exports
    function runBookletAction(fn, ext) {
      if (state.selected.length === 0) {
        toast("請先在左邊勾選至少 1 個場景");
        return;
      }
      const { pages } = buildBookletPages();
      fn(pages, ext ? bookletFilename(ext) : toast, toast);
    }

    document.getElementById("btn-print-book").addEventListener("click", () => {
      if (state.selected.length === 0) return toast("請先在左邊勾選至少 1 個場景");
      STD.printPages(buildBookletPages().pages, toast);
    });
    document.getElementById("btn-pdf-book").addEventListener("click", () => runBookletAction(STD.exportPDF, "pdf"));
    document.getElementById("btn-ppt-book").addEventListener("click", () => runBookletAction(STD.exportPPT, "pptx"));

    // Modal actions
    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.getElementById("all").addEventListener("click", (e) => {
      if (e.target.id === "all") closeModal();
    });
    document.getElementById("modal-print").addEventListener("click", () => {
      STD.printPages(buildBookletPages().pages, toast);
    });
    document.getElementById("modal-pdf").addEventListener("click", () => runBookletAction(STD.exportPDF, "pdf"));
    document.getElementById("modal-ppt").addEventListener("click", () => runBookletAction(STD.exportPPT, "pptx"));
  }

  document.addEventListener("DOMContentLoaded", init);
})();
