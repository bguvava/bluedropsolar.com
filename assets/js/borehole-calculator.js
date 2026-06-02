/* ============================================================
   BLUEDROP — borehole-calculator.js
   Live borehole cost estimator + WhatsApp CTA + PDF Export
   ============================================================ */
'use strict';

(function () {
  /* ── State ───────────────────────────────────────────────── */
  const state = {
    survey:   { value: 100,  label: 'Basic Resistivity Survey' },
    depth:    40,
    casing:   { value: 5,   label: 'uPVC Class 6 Standard' },
    pump:     { value: 225, label: 'DC Submersible Pump' },
    tank:     { value: 450, label: '2,500L Tank + Stand' },
    waterTest: false,
    permit:    false,
    location:  'urban',
  };

  /* ── Option group helper ─────────────────────────────────── */
  function bindOptionGroup(containerId, stateKey) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.option-btn').forEach(b => {
          b.classList.remove('selected');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('selected');
        btn.setAttribute('aria-pressed', 'true');
        state[stateKey] = { value: parseFloat(btn.dataset.value), label: btn.dataset.label };
        render();
      });
    });
  }

  /* ── Depth slider ────────────────────────────────────────── */
  const depthSlider = document.getElementById('depth-slider');
  const depthVal    = document.getElementById('depth-val');
  if (depthSlider) {
    depthSlider.addEventListener('input', () => {
      state.depth = parseInt(depthSlider.value);
      depthVal.textContent = state.depth;
      // Update fill
      const pct = ((state.depth - 40) / (250 - 40)) * 100;
      depthSlider.style.background = `linear-gradient(90deg, var(--blue) ${pct}%, var(--card-border) ${pct}%)`;
      render();
    });
  }

  /* ── Checkbox options ────────────────────────────────────── */
  const wtCheck = document.getElementById('water-test');
  const pmCheck = document.getElementById('permit');
  if (wtCheck) wtCheck.addEventListener('change', () => { state.waterTest = wtCheck.checked; render(); });
  if (pmCheck) pmCheck.addEventListener('change', () => { state.permit    = pmCheck.checked; render(); });

  /* ── Location toggle ─────────────────────────────────────── */
  const locUrban = document.getElementById('loc-urban');
  const locRural = document.getElementById('loc-rural');
  const locNote  = document.getElementById('location-note');
  if (locUrban && locRural) {
    locUrban.addEventListener('click', () => {
      state.location = 'urban';
      locUrban.classList.add('active'); locUrban.setAttribute('aria-pressed','true');
      locRural.classList.remove('active'); locRural.setAttribute('aria-pressed','false');
      if (locNote) locNote.textContent = 'Urban: standard mobilisation costs included.';
      render();
    });
    locRural.addEventListener('click', () => {
      state.location = 'rural';
      locRural.classList.add('active'); locRural.setAttribute('aria-pressed','true');
      locUrban.classList.remove('active'); locUrban.setAttribute('aria-pressed','false');
      if (locNote) locNote.textContent = 'Rural: +$150 mobilisation surcharge applied.';
      render();
    });
  }

  /* ── Calculate ───────────────────────────────────────────── */
  function calculate() {
    const drillCost  = 900 + ((state.depth - 40) / 5) * 150;
    // Casing is capped at 25m maximum regardless of drilling depth
    const casingDepth = Math.min(state.depth, 25);
    const casingCost = state.casing.value * casingDepth;
    const extra      = (state.waterTest ? 120 : 0) + (state.permit ? 80 : 0);
    const locSurcharge = state.location === 'rural' ? 150 : 0;
    const total = state.survey.value + drillCost + casingCost + state.pump.value + state.tank.value + extra + locSurcharge;
    return { drillCost, casingCost, extra, locSurcharge, total, casingDepth };
  }

  /* ── Render results ──────────────────────────────────────── */
  function render() {
    const { drillCost, casingCost, extra, locSurcharge, total, casingDepth } = calculate();

    setText('r-survey-name',    state.survey.label);
    setText('r-survey-price',   `$${state.survey.value}`);
    setText('r-drill-name',     `Drilling (${state.depth}m)`);
    setText('r-drill-price',    `$${drillCost.toLocaleString()}`);
    setText('r-casing-name',    `${state.casing.label} (${casingDepth}m)`);
    setText('r-casing-price',   `$${casingCost.toLocaleString()}`);
    setText('r-pump-name',      state.pump.label);
    setText('r-pump-price',     `$${state.pump.value}`);
    setText('r-tank-name',      state.tank.label);
    setText('r-tank-price',     state.tank.value > 0 ? `$${state.tank.value}` : '$0');
    setText('r-location-name',  state.location === 'rural' ? 'Rural Mobilisation Surcharge' : 'Urban Mobilisation');
    setText('r-location-price', locSurcharge > 0 ? `$${locSurcharge}` : '$0');
    setText('r-grand-total',    `$${total.toLocaleString()}`);

    // Extras rows
    const extrasRow  = document.getElementById('extras-row');
    const wtRow      = document.getElementById('r-watertest-row');
    const pmRow      = document.getElementById('r-permit-row');
    if (extrasRow) extrasRow.style.display = (state.waterTest || state.permit) ? '' : 'none';
    if (wtRow)     wtRow.style.display     = state.waterTest ? '' : 'none';
    if (pmRow)     pmRow.style.display     = state.permit    ? '' : 'none';

    buildWhatsApp(drillCost, casingCost, extra, locSurcharge, total, casingDepth);
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  /* ── WhatsApp message ────────────────────────────────────── */
  function buildWhatsApp(drill, casing, extra, loc, total, casingDepth) {
    const waBtn = document.getElementById('wa-bh-btn');
    if (!waBtn) return;
    const extras = [];
    if (state.waterTest) extras.push('Water Testing ($120)');
    if (state.permit)    extras.push('Permit Assistance ($80)');
    const extrasText = extras.length ? `%0A• Additional: ${extras.map(encodeURIComponent).join(', ')}` : '';
    const msg =
      `Hello Bluedrop! I used your Borehole Estimator and would like a formal quote.%0A%0A` +
      `*Borehole Configuration:*%0A` +
      `• Survey: ${encodeURIComponent(state.survey.label)} ($${state.survey.value})%0A` +
      `• Drilling Depth: ${state.depth}m ($${drill.toLocaleString()})%0A` +
      `• Casing: ${encodeURIComponent(state.casing.label)} (${casingDepth}m) ($${casing.toLocaleString()})%0A` +
      `• Pump: ${encodeURIComponent(state.pump.label)} ($${state.pump.value})%0A` +
      `• Tank: ${encodeURIComponent(state.tank.label)} ($${state.tank.value})` +
      extrasText +
      `%0A• Location: ${state.location.charAt(0).toUpperCase() + state.location.slice(1)}%0A%0A` +
      `*Estimated Total: $${total.toLocaleString()} USD*%0A%0APlease confirm and provide a formal quotation. Thank you.`;
    waBtn.href = `https://wa.me/263779695961?text=${msg}`;
  }

  /* ── PDF Export ──────────────────────────────────────────── */
  document.getElementById('export-pdf-btn')?.addEventListener('click', async () => {
    if (typeof window.jspdf === 'undefined') {
      alert('PDF library is still loading. Please try again in a moment.');
      return;
    }
    const { jsPDF } = window.jspdf;
    const { drillCost, casingCost, extra, locSurcharge, total, casingDepth } = calculate();
    const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
    const margin = 20;
    let y = margin;

    // Header bar
    doc.setFillColor(10, 10, 10);
    doc.rect(0, 0, 210, 35, 'F');

    // Company name
    doc.setTextColor(26, 115, 232);
    doc.setFontSize(20); doc.setFont('helvetica', 'bold');
    doc.text('BLUEDROP', margin, 18);
    doc.setTextColor(76, 175, 80);
    doc.text(' SOLAR & IRRIGATION', margin + 38, 18);

    doc.setTextColor(158, 158, 158);
    doc.setFontSize(8); doc.setFont('helvetica', 'normal');
    doc.text('www.bluedropsolutions.co.zw  |  sales@bluedropsolar.com  |  +263 77 969 5961', margin, 26);

    y = 50;
    // Title
    doc.setTextColor(10, 10, 10);
    doc.setFontSize(16); doc.setFont('helvetica', 'bold');
    doc.text('BOREHOLE COST ESTIMATE', margin, y); y += 8;

    doc.setFontSize(9); doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated: ${new Date().toLocaleDateString('en-ZW', { day:'2-digit', month:'long', year:'numeric' })}`, margin, y);
    doc.text('Valid for 30 days from date of issue', 210 - margin, y, { align: 'right' });
    y += 12;

    // Divider
    doc.setDrawColor(200, 200, 200); doc.line(margin, y, 210 - margin, y); y += 8;

    // Line items - Use casingDepth instead of state.depth for casing
    const rows = [
      ['Hydrogeological Survey', state.survey.label, `$${state.survey.value}`],
      ['Drilling', `${state.depth}m depth`, `$${drillCost.toLocaleString()}`],
      ['Casing', `${state.casing.label} (${casingDepth}m)`, `$${casingCost.toLocaleString()}`],
      ['Pump', state.pump.label, `$${state.pump.value}`],
      ['Water Tank', state.tank.label, `$${state.tank.value}`],
    ];
    if (state.waterTest) rows.push(['Additional', 'Water Quality Testing', '$120']);
    if (state.permit)    rows.push(['Additional', 'Drilling Permit Assistance', '$80']);
    rows.push(['Location', state.location === 'rural' ? 'Rural Mobilisation Surcharge' : 'Urban (Standard)', `$${locSurcharge}`]);

    // Table header
    doc.setFillColor(248, 250, 251);
    doc.rect(margin, y - 4, 170, 8, 'F');
    doc.setTextColor(100, 100, 100); doc.setFontSize(8); doc.setFont('helvetica', 'bold');
    doc.text('CATEGORY', margin + 2, y + 1);
    doc.text('DESCRIPTION', margin + 45, y + 1);
    doc.text('AMOUNT', 210 - margin - 2, y + 1, { align: 'right' });
    y += 8;

    rows.forEach((row, i) => {
      if (i % 2 === 0) { doc.setFillColor(253, 253, 253); doc.rect(margin, y - 4, 170, 7, 'F'); }
      doc.setTextColor(10, 10, 10); doc.setFont('helvetica', 'bold'); doc.setFontSize(8.5);
      doc.text(row[0], margin + 2, y + 1);
      doc.setFont('helvetica', 'normal'); doc.setTextColor(80, 80, 80);
      doc.text(row[1], margin + 45, y + 1);
      doc.setFont('helvetica', 'bold'); doc.setTextColor(26, 115, 232);
      doc.text(row[2], 210 - margin - 2, y + 1, { align: 'right' });
      y += 8;
    });

    // Divider + Total
    doc.setDrawColor(200, 200, 200); doc.line(margin, y, 210 - margin, y); y += 6;
    doc.setFillColor(10, 10, 10);
    doc.rect(margin, y - 4, 170, 12, 'F');
    doc.setTextColor(255, 255, 255); doc.setFontSize(11); doc.setFont('helvetica', 'bold');
    doc.text('ESTIMATED TOTAL (USD)', margin + 4, y + 4);
    doc.setTextColor(76, 175, 80);
    doc.text(`$${total.toLocaleString()}`, 210 - margin - 4, y + 4, { align: 'right' });
    y += 20;

    // Notes
    doc.setTextColor(100, 100, 100); doc.setFont('helvetica', 'italic'); doc.setFontSize(8);
    doc.text('Note: This estimate is indicative only. Final pricing is subject to site inspection and formal assessment by Bluedrop.', margin, y, { maxWidth: 170 });
    y += 12;
    doc.text('All prices are in United States Dollars (USD). Bluedrop reserves the right to adjust pricing based on site conditions.', margin, y, { maxWidth: 170 });

    // Footer
    doc.setFillColor(10, 10, 10);
    doc.rect(0, 280, 210, 17, 'F');
    doc.setTextColor(100, 100, 100); doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5);
    doc.text('Bluedrop Solar & Irrigation  |  +263 77 969 5961  |  +263 715 204 072  |  sales@bluedropsolar.com  |  www.bluedropsolutions.co.zw', 105, 290, { align: 'center' });

    doc.save(`Bluedrop-Borehole-Estimate-${Date.now()}.pdf`);
  });

  /* ── Init ────────────────────────────────────────────────── */
  bindOptionGroup('survey-options',  'survey');
  bindOptionGroup('casing-options',  'casing');
  bindOptionGroup('pump-options',    'pump');
  bindOptionGroup('tank-options',    'tank');
  render();
})();
