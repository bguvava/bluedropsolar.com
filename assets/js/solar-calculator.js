/* ============================================================
   BLUEDROP — solar-calculator.js
   Handles live solar system sizing calculations + WhatsApp CTA
   ============================================================ */
'use strict';

(function () {
  const body        = document.getElementById('appliance-body');
  const addRowBtn   = document.getElementById('add-row-btn');
  const waBtn       = document.getElementById('wa-solar-btn');
  const rWh         = document.getElementById('r-wh');
  const rPanels     = document.getElementById('r-panels');
  const rBattery    = document.getElementById('r-battery');
  const rInverter   = document.getElementById('r-inverter');
  let   voltage     = 12;

  /* ── Row template ───────────────────────────────────────── */
  function createRow(name='', qty=1, watts=0, hrs=1) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><input class="appliance-input" type="text" value="${name}" placeholder="e.g. Laptop" aria-label="Appliance name"></td>
      <td><input class="appliance-input" type="number" value="${qty}" min="1" style="width:55px" aria-label="Quantity"></td>
      <td><input class="appliance-input" type="number" value="${watts}" min="0" style="width:70px" aria-label="Watts"></td>
      <td><input class="appliance-input" type="number" value="${hrs}" min="0" max="24" step="0.5" style="width:65px" aria-label="Hours per day"></td>
      <td class="wh-cell" style="font-family:var(--font-mono);color:var(--blue);font-weight:600;">0</td>
      <td><button class="remove-row" aria-label="Remove row"><i class="fa-solid fa-xmark"></i></button></td>`;
    return tr;
  }

  /* ── Calculate ──────────────────────────────────────────── */
  function calculate() {
    const rows = body.querySelectorAll('tr');
    let totalWh = 0;
    let peakW   = 0;

    rows.forEach(row => {
      const inputs = row.querySelectorAll('input');
      if (inputs.length < 4) return;
      const qty   = parseFloat(inputs[1].value) || 0;
      const watts = parseFloat(inputs[2].value) || 0;
      const hrs   = parseFloat(inputs[3].value) || 0;
      const wh    = qty * watts * hrs;
      row.querySelector('.wh-cell').textContent = Math.round(wh).toLocaleString();
      totalWh += wh;
      peakW   += qty * watts;
    });

    // Recommendations
    const adjustedWh   = totalWh / 0.8;          // 20% system inefficiency
    const panelW        = adjustedWh / 5;          // 5 peak sun hours (Zimbabwe avg)
    const batteryAh     = (totalWh * 2) / (voltage * 0.5); // 2 days, 50% DoD
    const inverterVA    = peakW * 1.25;            // 25% headroom

    rWh.innerHTML      = `${Math.round(totalWh).toLocaleString()} <span>Wh/day</span>`;
    rPanels.innerHTML  = `${Math.ceil(panelW)} <span>W (panels)</span>`;
    rBattery.innerHTML = `${Math.ceil(batteryAh)} <span>Ah @ ${voltage}V</span>`;
    rInverter.innerHTML= `${Math.ceil(inverterVA).toLocaleString()} <span>VA / W</span>`;

    buildWhatsApp(totalWh, panelW, batteryAh, inverterVA, rows);
  }

  /* ── WhatsApp Link ──────────────────────────────────────── */
  function buildWhatsApp(wh, panels, battery, inverter, rows) {
    let list = '';
    rows.forEach(row => {
      const inputs = row.querySelectorAll('input');
      if (inputs.length < 4) return;
      const name  = inputs[0].value || 'Appliance';
      const qty   = inputs[1].value;
      const watts = inputs[2].value;
      const hrs   = inputs[3].value;
      list += `%0A• ${encodeURIComponent(name)}: ${qty}x ${watts}W × ${hrs}h/day`;
    });
    const msg =
      `Hello Bluedrop! I used your Solar Calculator and would like a quote.%0A%0A` +
      `*Appliances:*${list}%0A%0A` +
      `*Estimated Requirements:*%0A` +
      `• Daily Load: ${Math.round(wh).toLocaleString()} Wh/day%0A` +
      `• Solar Panels: ~${Math.ceil(panels)}W%0A` +
      `• Battery: ~${Math.ceil(battery)}Ah @ ${voltage}V%0A` +
      `• Inverter: ~${Math.ceil(inverter)}VA%0A%0A` +
      `Please provide a formal quotation. Thank you.`;
    waBtn.href = `https://wa.me/263779695961?text=${msg}`;
  }

  /* ── Event Delegation ───────────────────────────────────── */
  body.addEventListener('input', calculate);
  body.addEventListener('click', (e) => {
    const btn = e.target.closest('.remove-row');
    if (btn && body.rows.length > 1) {
      btn.closest('tr').remove();
      calculate();
    }
  });

  addRowBtn.addEventListener('click', () => {
    body.appendChild(createRow());
    calculate();
    body.lastElementChild.querySelector('input').focus();
  });

  /* ── Voltage Toggle ─────────────────────────────────────── */
  document.querySelectorAll('.voltage-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.voltage-btn').forEach(b => {
        b.classList.remove('active'); b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      voltage = parseInt(btn.dataset.v);
      calculate();
    });
  });

  // Initial calculation
  calculate();
})();
