import { parseNum, toMoney, calcInvoice } from './utils.js';

// ===== DOM refs =====
const bidEl = document.getElementById('bid');
const premiumPctEl = document.getElementById('premiumPct');
const handlingEl = document.getElementById('handling');
const taxPctEl = document.getElementById('taxPct');
const outputsEl = document.getElementById('outputs');
const quickTableBody = document.querySelector('#quickTable tbody');

// ===== Render outputs (top card) =====
function renderOutputs() {
  const bid = parseNum(bidEl.value);
  const premiumPct = parseNum(premiumPctEl.value);
  const handling = parseNum(handlingEl.value);
  const taxPct = parseNum(taxPctEl.value);

  const { premium, subtotal, tax, total } = calcInvoice(bid, premiumPct, handling, taxPct);

  outputsEl.innerHTML = `
    <div>Bid</div><div>$${toMoney(bid)}</div>
    <div>Buyer’s Premium (${toMoney(premiumPct)}%)</div><div>$${toMoney(premium)}</div>
    <div>Handling Fee</div><div>$${toMoney(handling)}</div>
    <div>Subtotal</div><div>$${toMoney(subtotal)}</div>
    <div>Tax (${toMoney(taxPct)}%)</div><div>$${toMoney(tax)}</div>
    <div class="total"><span>Final Total</span><span>$${toMoney(total)}</span></div>
  `;
}

// ===== Render quick comparison table =====
function renderQuickTable() {
  const premiumPct = parseNum(premiumPctEl.value);
  const handling = parseNum(handlingEl.value);
  const taxPct = parseNum(taxPctEl.value);

  const bids = [5,10,15,20,25,30,40,50,75,100,125,150,175,200,250,500,900,1000];

  quickTableBody.innerHTML = bids.map(b => {
    const r = calcInvoice(b, premiumPct, handling, taxPct);
    return `
      <tr>
        <td>$${toMoney(r.bid)}</td>
        <td>$${toMoney(r.premium)}</td>
        <td>$${toMoney(r.handling)}</td>
        <td>$${toMoney(r.subtotal)}</td>
        <td>$${toMoney(r.tax)}</td>
        <td>$${toMoney(r.total)}</td>
      </tr>
    `;
  }).join('');
}

// ===== Events =====
[bidEl, premiumPctEl, handlingEl, taxPctEl].forEach(el => {
  el.addEventListener('input', () => {
    renderOutputs();
    renderQuickTable();
  });
});

// Quick preset buttons
document.querySelectorAll('button[data-bid]').forEach(btn => {
  btn.addEventListener('click', () => {
    bidEl.value = btn.dataset.bid;
    renderOutputs();
    renderQuickTable();
    bidEl.focus();
    bidEl.select();
  });
});

// Initial render
renderOutputs();
renderQuickTable();
