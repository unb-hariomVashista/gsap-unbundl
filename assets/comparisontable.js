function comparisontable() {
  // Data model
  let columns = [
    { id: "col-1", title: "MORNING RECOVERY" },
    { id: "col-2", title: "HYDRATION POWDER" },
  ];

  const MAX_COLS = 3;
  const MIN_COLS = 2;

  let rows = [
    { id: "r1", feature: "Clinically Proven**", values: [true, false] },
    { id: "r2", feature: "Electrolytes", values: [true, false] },
    {
      id: "r3",
      feature: "No Artificial Colors or Sweeteners",
      values: [true, false],
    },
    { id: "r4", feature: "Patent-Pending Technology", values: [true, false] },
    { id: "r5", feature: "Proprietary Herbal Blend", values: [true, false] },
  ];

  // Normalize values
  rows.forEach((r) => {
    while (r.values.length < columns.length) r.values.push(false);
    while (r.values.length > columns.length) r.values.pop();
  });

  // Elements
  const tableWrap = document.getElementById("comparison-table-wrap");
  const columnsEditor = document.getElementById("columns-editor");
  const rowsEditor = document.getElementById("rows-editor");
  const addColBtn = document.getElementById("addColBtn");
  const removeColBtn = document.getElementById("removeColBtn");
  const addRowBtn = document.getElementById("addRowBtn");
  const removeLastRowBtn = document.getElementById("removeLastRowBtn");
  const copyBtn = document.getElementById("cmpCopyBtn");

  // NEW COLOR INPUTS
  const cmpHeadBg = document.getElementById("cmpHeadBg");
  const cmpHeadText = document.getElementById("cmpHeadText");
  const cmpRowOdd = document.getElementById("cmpRowOdd");
  const cmpRowEven = document.getElementById("cmpRowEven");
  const cmpCheckColor = document.getElementById("cmpCheckColor");
  const cmpCrossColor = document.getElementById("cmpCrossColor");

  // SVG icons
  function getCheckSVG() {
    return `
      <svg width="18" height="18" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="11" fill="${cmpCheckColor.value}"/>
        <path d="M7 12.5l2.5 2.5L17 8" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }

  function getCrossSVG() {
    return `
      <svg width="18" height="18" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="11" fill="${cmpCrossColor.value}"/>
        <path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }

  function uid(prefix = "id") {
    return prefix + "-" + Math.random().toString(36).slice(2, 8);
  }
  function escapeHtml(s) {
    if (!s && s !== 0) return "";
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // =====================================================
  // PREVIEW RENDER
  // =====================================================
  function renderPreview() {
    const colCount = columns.length;

    let html = `
      <div class="cmp-table" style="width:max-content;margin: 0 auto;border-radius:8px;overflow:scroll;border:1px solid #e6e6e6;background:#fff;">
        <div class="cmp-head"
          style="display:grid;grid-template-columns:2fr repeat(${colCount},1fr);
          align-items:center;background:${cmpHeadBg.value};color:${cmpHeadText.value};
          padding:10px 10px;font-weight:700; gap: 8px;">
          <div>FEATURES</div>
    `;

    columns.forEach((col) => {
      html += `<div style="text-align:center;font-size:14px;">${escapeHtml(
        col.title
      )}</div>`;
    });

    html += `</div><div class="cmp-body">`;

    rows.forEach((row, rIndex) => {
      const bg = rIndex % 2 === 0 ? cmpRowOdd.value : cmpRowEven.value;

      html += `
        <div class="cmp-row"
          style="display:grid;grid-template-columns:2fr repeat(${colCount},1fr);
          align-items:center;border-bottom:1px solid #eee;background:${bg};">

          <div style="padding:12px;font-size:14px;">
            ${escapeHtml(row.feature)}
          </div>
      `;

      for (let c = 0; c < colCount; c++) {
        const val = row.values[c] ? getCheckSVG() : getCrossSVG();
        html += `<div style="text-align:center;padding:12px;">${val}</div>`;
      }

      html += `</div>`;
    });

    html += `</div></div>`;
    tableWrap.innerHTML = html;
  }

  // =====================================================
  // EDITORS
  // =====================================================
  function renderColumnsEditor() {
    columnsEditor.innerHTML = "";
    columns.forEach((col, i) => {
      const div = document.createElement("div");
      div.style.display = "flex";
      div.style.gap = "8px";
      div.style.marginBottom = "8px";
      div.style.alignItems = "center";

      const label = document.createElement("div");
      label.textContent = "Product";
      label.style.minWidth = "90px";
      label.style.fontWeight = "700";

      const input = document.createElement("input");
      input.type = "text";
      input.value = col.title;
      input.style.flex = "1";
      input.addEventListener("input", (e) => {
        columns[i].title = e.target.value;
        renderPreview();
      });

      div.appendChild(label);
      div.appendChild(input);
      columnsEditor.appendChild(div);
    });
  }

  function renderRowsEditor() {
    rowsEditor.innerHTML = "";
    rows.forEach((row, rIndex) => {
      const wrap = document.createElement("div");
      wrap.style.display = "flex";
      wrap.style.flexWrap = "wrap";
      wrap.style.gap = "12px";
      wrap.style.background = "#ededed";
      wrap.style.padding = "8px";

      const feat = document.createElement("input");
      feat.type = "text";
      feat.value = row.feature;
      feat.addEventListener("input", (e) => {
        rows[rIndex].feature = e.target.value;
        renderPreview();
      });
      wrap.appendChild(feat);

      for (let c = 0; c < columns.length; c++) {
        const btn = document.createElement("button");
        btn.textContent = row.values[c] ? "✓" : "✕";
        btn.style.width = "56px";
        btn.style.height = "40px";
        btn.style.cursor = "pointer";
        btn.style.borderRadius = "6px";
        btn.style.border = "1px solid #ccc";
        btn.style.background = row.values[c] ? "#eaf7ee" : "#fff5f5";

        btn.onclick = () => {
          row.values[c] = !row.values[c];
          renderRowsEditor();
          renderPreview();
        };

        wrap.appendChild(btn);
      }

      const remove = document.createElement("button");
      remove.textContent = "Remove";
      remove.classList.add("copyCodeBtn");
      remove.onclick = () => {
        rows.splice(rIndex, 1);
        renderRowsEditor();
        renderPreview();
      };
      wrap.appendChild(remove);

      rowsEditor.appendChild(wrap);
    });
  }

  // =====================================================
  // COPY FINAL TABLE HTML
  // =====================================================
  function getFinalTableHTML() {
    const colCount = columns.length;

    let html = `
<div class="cmp-table" style="width:100%t;margin: 0 auto;border-radius:8px;max-width: 1200px;border:1px solid #e6e6e6;background:#fff;">
  <div class="cmp-head"
    style="display:grid;grid-template-columns:2fr repeat(${colCount},1fr);
    align-items:center;background:${cmpHeadBg.value};color:${cmpHeadText.value};
    padding:10px 10px;font-weight:700; gap: 8px;">
    <div>FEATURES</div>
`;

    columns.forEach((col) => {
      html += `<div style="text-align:center;font-size:14px;">${escapeHtml(
        col.title
      )}</div>`;
    });

    html += `</div><div class="cmp-body">`;

    rows.forEach((row, rIndex) => {
      const bg = rIndex % 2 === 0 ? cmpRowOdd.value : cmpRowEven.value;

      html += `
    <div class="cmp-row"
      style="display:grid;grid-template-columns:2fr repeat(${colCount},1fr);
      align-items:center;border-bottom:1px solid #eee;background:${bg};">
      <div style="padding:12px;font-size:14px;">${escapeHtml(row.feature)}</div>
    `;

      for (let c = 0; c < colCount; c++) {
        html += `<div style="text-align:center;padding:12px;">${
          row.values[c] ? getCheckSVG() : getCrossSVG()
        }</div>`;
      }

      html += `</div>`;
    });

    html += `</div></div>`;

    return html;
  }

  // COPY BUTTON LOGIC
  copyBtn.onclick = async () => {
    const finalHTML = getFinalTableHTML();

    try {
      await navigator.clipboard.writeText(finalHTML);

      const originalText = "Copy Code";
      copyBtn.textContent = "Copied! ✔";
      copyBtn.style.background = "#4CAF50";
      copyBtn.style.color = "#fff";
      copyBtn.style.transform = "scale(1.05)";
      copyBtn.style.transition = "0.3s";

      setTimeout(() => {
        copyBtn.style.background = "";
        copyBtn.textContent = originalText;
        copyBtn.style.color = "";
        copyBtn.style.transform = "scale(1)";
      }, 2000);
    } catch (err) {
      alert("Copy failed!");
    }
  };

  // =====================================================
  // BUTTON EVENTS
  // =====================================================
  addColBtn.onclick = () => {
    if (columns.length >= MAX_COLS)
      return alert("Maximum " + MAX_COLS + " product columns allowed.");

    columns.push({ id: uid("col"), title: "PRODUCT " + columns.length });

    rows.forEach((r) => r.values.push(false));

    renderColumnsEditor();
    renderRowsEditor();
    renderPreview();
  };

  removeColBtn.onclick = () => {
    if (columns.length <= MIN_COLS)
      return alert("Minimum " + MIN_COLS + " product columns required.");

    columns.pop();
    rows.forEach((r) => r.values.pop());

    renderColumnsEditor();
    renderRowsEditor();
    renderPreview();
  };

  addRowBtn.onclick = () => {
    rows.push({
      id: uid("r"),
      feature: "New feature",
      values: columns.map(() => false),
    });

    renderRowsEditor();
    renderPreview();
  };

  removeLastRowBtn.onclick = () => {
    if (rows.length === 0) return;
    rows.pop();
    renderRowsEditor();
    renderPreview();
  };

  // LIVE COLOR UPDATE
  [
    cmpHeadBg,
    cmpHeadText,
    cmpRowOdd,
    cmpRowEven,
    cmpCheckColor,
    cmpCrossColor,
  ].forEach((input) => input?.addEventListener("input", renderPreview));

  // INIT
  renderColumnsEditor();
  renderRowsEditor();
  renderPreview();
}

comparisontable();
