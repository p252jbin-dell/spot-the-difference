/* Export helpers: PNG (canvas), PDF (jsPDF), PPT (PptxGenJS), and Print (@media print) */
(function () {
  "use strict";
  const STD = (window.STD = window.STD || {});

  function svgToCanvas(svgStr, scale) {
    return new Promise((resolve, reject) => {
      const mW = /width="([\d.]+)"/.exec(svgStr);
      const mH = /height="([\d.]+)"/.exec(svgStr);
      const w = mW ? parseFloat(mW[1]) : 794;
      const h = mH ? parseFloat(mH[1]) : 1123;
      const sc = scale || 2;

      const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(w * sc);
        canvas.height = Math.round(h * sc);
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        resolve({ canvas, w, h, isLand: w > h });
      };
      img.onerror = (err) => {
        URL.revokeObjectURL(url);
        reject(err);
      };
      img.src = url;
    });
  }

  function downloadBlob(blob, filename) {
    const a = document.createElement("a");
    const url = URL.createObjectURL(blob);
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 250);
  }

  STD.exportPNG = async function (svgStr, filename, onToast) {
    try {
      const { canvas } = await svgToCanvas(svgStr, 2.2);
      canvas.toBlob((blob) => {
        if (!blob) {
          onToast && onToast("產生圖片失敗，請稍後再試");
          return;
        }
        downloadBlob(blob, filename);
        onToast && onToast("已下載：" + filename);
      }, "image/png");
    } catch (e) {
      console.error(e);
      onToast && onToast("下載圖片時發生錯誤");
    }
  };

  STD.printPages = function (pages, onToast) {
    const printEl = document.getElementById("print");
    printEl.innerHTML = pages
      .map((p) => {
        const cls = p.layout === "landscape" ? "landscape" : "portrait";
        return `<div class="print-page ${cls}">${p.svg}</div>`;
      })
      .join("");
    onToast && onToast("開啟列印視窗（建議邊界設為「無」、縮放 100%）");
    setTimeout(() => window.print(), 120);
  };

  STD.exportPDF = async function (pages, filename, onToast) {
    const jspdfLib = window.jspdf && window.jspdf.jsPDF;
    if (!jspdfLib) {
      onToast && onToast("PDF 套件尚未載入（可能離線中），改開列印視窗讓您另存 PDF");
      STD.printPages(pages);
      return;
    }
    try {
      onToast && onToast(`正在產生 PDF（共 ${pages.length} 頁）…`);
      let doc = null;
      for (let i = 0; i < pages.length; i++) {
        const p = pages[i];
        const { canvas, isLand } = await svgToCanvas(p.svg, 2.0);
        const imgData = canvas.toDataURL("image/jpeg", 0.92);
        const orient = isLand ? "landscape" : "portrait";
        if (i === 0) {
          doc = new jspdfLib({ orientation: orient, unit: "mm", format: "a4" });
        } else {
          doc.addPage("a4", orient);
        }
        const pw = isLand ? 297 : 210;
        const ph = isLand ? 210 : 297;
        doc.addImage(imgData, "JPEG", 0, 0, pw, ph);
      }
      doc.save(filename);
      onToast && onToast("已下載：" + filename);
    } catch (e) {
      console.error(e);
      onToast && onToast("PDF 產生失敗，建議使用「列印」另存 PDF");
    }
  };

  STD.exportPPT = async function (pages, filename, onToast) {
    if (typeof window.PptxGenJS !== "function") {
      onToast && onToast("PPT 套件尚未載入（請確認網路連線後再試）");
      return;
    }
    try {
      onToast && onToast(`正在產生 PPT（共 ${pages.length} 頁）…`);
      const pptx = new window.PptxGenJS();
      // A4 sizes in inches: 8.27 x 11.69
      pptx.defineLayout({ name: "A4_PORTRAIT", width: 8.27, height: 11.69 });
      pptx.defineLayout({ name: "A4_LANDSCAPE", width: 11.69, height: 8.27 });

      const firstIsLand = pages[0] && pages[0].layout === "landscape";
      pptx.layout = firstIsLand ? "A4_LANDSCAPE" : "A4_PORTRAIT";
      const sw = firstIsLand ? 11.69 : 8.27;
      const sh = firstIsLand ? 8.27 : 11.69;

      for (const p of pages) {
        const { canvas, isLand } = await svgToCanvas(p.svg, 1.9);
        const dataUrl = canvas.toDataURL("image/png");
        const slide = pptx.addSlide();
        if (isLand === firstIsLand) {
          slide.addImage({ data: dataUrl, x: 0, y: 0, w: sw, h: sh });
        } else {
          // Center rotated-compatible aspect ratio cleanly within slide
          const scale = Math.min(sw / (isLand ? 11.69 : 8.27), sh / (isLand ? 8.27 : 11.69));
          const iw = (isLand ? 11.69 : 8.27) * scale;
          const ih = (isLand ? 8.27 : 11.69) * scale;
          slide.addImage({ data: dataUrl, x: (sw - iw) / 2, y: (sh - ih) / 2, w: iw, h: ih });
        }
      }
      await pptx.writeFile({ fileName: filename });
      onToast && onToast("已下載：" + filename);
    } catch (e) {
      console.error(e);
      onToast && onToast("PPT 產生失敗，請稍後再試");
    }
  };
})();
