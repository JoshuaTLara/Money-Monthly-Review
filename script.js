const DB_NAME = 'money-monthly-review';
const DB_VERSION = 1;
const MONTH_STORE = 'months';
const STORAGE_KEYS = {
  customCategories: 'customCategories',
  currentReview: 'money-monthly-review-current'
};

const BASE_RULES = window.CATEGORIES || {};
const BASE_CATEGORY_NAMES = [
  'Income',
  'Groceries',
  'Dining',
  'Gas',
  'Rent',
  'Utilities',
  'Insurance',
  'Subscriptions',
  'Shopping',
  'Home',
  'Medical',
  'Student Loans',
  'Tithing',
  'Transfer',
  'One-Time Expenses',
  'Uncategorized'
];

const PROFILE_LABELS = {
  WellsFargo_WithHeaders: 'Wells Fargo checking with headers',
  YourBank_NoHeader_5Cols: 'Wells Fargo legacy five-column export',
  USBank_WithHeaders: 'US Bank with headers',
  USBank_NoHeaderBody: 'US Bank body rows without headers',
  Unknown: 'Unknown or custom CSV'
};

const SELECTABLE_PROFILES = [
  'WellsFargo_WithHeaders',
  'YourBank_NoHeader_5Cols',
  'USBank_WithHeaders',
  'USBank_NoHeaderBody',
  'Unknown'
];

const RITUAL_STEPS = ['import', 'categorize', 'reflect', 'done'];

const RULE_STOPWORDS = new Set([
  'WEB', 'PAYMENT', 'POS', 'DEBIT', 'CREDIT', 'ACH', 'CARD', 'PURCHASE',
  'AUTHORIZED', 'ON', 'THE', 'AND', 'ONLINE', 'TRANSFER', 'FROM', 'TO',
  'CHECK', 'CHECKCARD', 'WITHDRAWAL', 'WITHDRAW', 'ATM', 'DEPOSIT',
  'FEE', 'AUTOPAY', 'AUTO', 'BILL', 'PMT', 'PAY', 'MOBILE', 'RECURRING',
  'VISA', 'DISCOVER', 'MASTER', 'SERVICE', 'STORE', 'MARKET'
]);

const DEMO_ROWS = [
  { Date: '2026-05-01', Amount: 3850.00, Description: 'PAYROLL DIRECT DEPOSIT' },
  { Date: '2026-05-01', Amount: -1425.00, Description: 'PAYLEASE RENT PAYMENT' },
  { Date: '2026-05-02', Amount: -94.12, Description: 'COSTCO WHOLESALE' },
  { Date: '2026-05-03', Amount: -38.44, Description: 'MAVERIK STORE 414' },
  { Date: '2026-05-04', Amount: -18.63, Description: 'CHICK FIL A' },
  { Date: '2026-05-05', Amount: -121.20, Description: 'NW ENERGY AUTOPAY' },
  { Date: '2026-05-06', Amount: -15.99, Description: 'NETFLIX.COM' },
  { Date: '2026-05-07', Amount: -76.31, Description: 'WALMART SUPERCENTER' },
  { Date: '2026-05-08', Amount: -52.18, Description: 'AMAZON MARKETPLACE' },
  { Date: '2026-05-09', Amount: -63.02, Description: 'SHELL OIL 09217' },
  { Date: '2026-05-10', Amount: -250.00, Description: 'CH JESUSCHRIST DONATION' },
  { Date: '2026-05-11', Amount: -44.20, Description: 'TARGET STORE' },
  { Date: '2026-05-12', Amount: -29.00, Description: 'OPENAI CHATGPT SUBSCRIPTION' },
  { Date: '2026-05-13', Amount: -86.76, Description: 'SAFEWAY STORE' },
  { Date: '2026-05-14', Amount: -31.88, Description: 'DOMINOS PIZZA' },
  { Date: '2026-05-15', Amount: 620.00, Description: 'CUSTOM MACHINING PAYMENT' },
  { Date: '2026-05-16', Amount: -115.45, Description: 'GEICO AUTO' },
  { Date: '2026-05-17', Amount: -22.35, Description: 'CVS PHARMACY' },
  { Date: '2026-05-18', Amount: -48.70, Description: 'UNFAMILIAR LOCAL MERCHANT' }
];

const DEMO_HISTORY = [
  createDemoMonth('2026-02', 'February 2026', [
    { Date: '2026-02-01', Amount: 3850, Description: 'PAYROLL DIRECT DEPOSIT' },
    { Date: '2026-02-01', Amount: -1425, Description: 'PAYLEASE RENT PAYMENT' },
    { Date: '2026-02-04', Amount: -362.77, Description: 'WALMART SUPERCENTER' },
    { Date: '2026-02-07', Amount: -188.24, Description: 'SHELL OIL AND MAVERIK GAS' },
    { Date: '2026-02-10', Amount: -212.86, Description: 'DINING AND COFFEE' },
    { Date: '2026-02-13', Amount: -121.20, Description: 'NW ENERGY AUTOPAY' },
    { Date: '2026-02-14', Amount: -29.00, Description: 'OPENAI CHATGPT SUBSCRIPTION' },
    { Date: '2026-02-15', Amount: -250.00, Description: 'CH JESUSCHRIST DONATION' },
    { Date: '2026-02-18', Amount: -95.45, Description: 'GEICO AUTO' },
    { Date: '2026-02-20', Amount: 520, Description: 'CUSTOM MACHINING PAYMENT' }
  ], 'Groceries and dining both felt normal this month.', 'Keep fuel spending under 200.'),
  createDemoMonth('2026-03', 'March 2026', [
    { Date: '2026-03-01', Amount: 3850, Description: 'PAYROLL DIRECT DEPOSIT' },
    { Date: '2026-03-01', Amount: -1425, Description: 'PAYLEASE RENT PAYMENT' },
    { Date: '2026-03-03', Amount: -418.10, Description: 'COSTCO WHOLESALE' },
    { Date: '2026-03-07', Amount: -206.90, Description: 'MAVERIK GAS' },
    { Date: '2026-03-09', Amount: -310.42, Description: 'DINING AND TAKEOUT' },
    { Date: '2026-03-12', Amount: -121.20, Description: 'NW ENERGY AUTOPAY' },
    { Date: '2026-03-14', Amount: -29.00, Description: 'OPENAI CHATGPT SUBSCRIPTION' },
    { Date: '2026-03-15', Amount: -250.00, Description: 'CH JESUSCHRIST DONATION' },
    { Date: '2026-03-18', Amount: -95.45, Description: 'GEICO AUTO' },
    { Date: '2026-03-22', Amount: -142.20, Description: 'AMAZON MARKETPLACE' },
    { Date: '2026-03-26', Amount: 620, Description: 'CUSTOM MACHINING PAYMENT' }
  ], 'Takeout crept up while the week was busy.', 'Plan simple dinners before the next pay period.'),
  createDemoMonth('2026-04', 'April 2026', [
    { Date: '2026-04-01', Amount: 3850, Description: 'PAYROLL DIRECT DEPOSIT' },
    { Date: '2026-04-01', Amount: -1425, Description: 'PAYLEASE RENT PAYMENT' },
    { Date: '2026-04-03', Amount: -386.12, Description: 'SAFEWAY AND COSTCO' },
    { Date: '2026-04-06', Amount: -172.35, Description: 'SHELL OIL' },
    { Date: '2026-04-09', Amount: -184.60, Description: 'DINING AND COFFEE' },
    { Date: '2026-04-12', Amount: -121.20, Description: 'NW ENERGY AUTOPAY' },
    { Date: '2026-04-14', Amount: -29.00, Description: 'OPENAI CHATGPT SUBSCRIPTION' },
    { Date: '2026-04-15', Amount: -250.00, Description: 'CH JESUSCHRIST DONATION' },
    { Date: '2026-04-18', Amount: -115.45, Description: 'GEICO AUTO' },
    { Date: '2026-04-19', Amount: -72.18, Description: 'CVS PHARMACY' },
    { Date: '2026-04-27', Amount: 620, Description: 'CUSTOM MACHINING PAYMENT' }
  ], 'Better dining month. Medical was a little higher.', 'Keep the monthly review under 30 minutes.')
];

const state = {
  db: null,
  storageReady: false,
  activeView: 'review',
  importPreview: null,
  currentRows: [],
  monthLabel: '',
  monthNotes: '',
  monthGoal: '',
  reviewFilter: 'uncategorized',
  ritualStep: '',
  savedMonths: [],
  whiteboardMonthId: ''
};

const els = {};

document.addEventListener('DOMContentLoaded', init);

async function init() {
  cacheElements();
  bindEvents();
  restoreCurrentReview();

  try {
    state.db = await openDatabase();
    state.storageReady = !!state.db;
  } catch (error) {
    console.warn('IndexedDB unavailable, falling back to localStorage.', error);
    state.storageReady = false;
  }

  state.savedMonths = await loadSavedMonths();
  renderAll();
}

function cacheElements() {
  [
    'drop-zone',
    'file-input',
    'demo-data-button',
    'import-continue-button',
    'clear-current-button',
    'import-preview',
    'review-workbench',
    'storage-status',
    'brand-period',
    'ritual-eyebrow',
    'current-net-card',
    'save-month-button',
    'copy-current-summary',
    'whiteboard-month-select',
    'whiteboard-content',
    'copy-whiteboard-button',
    'print-whiteboard-button',
    'year-content',
    'rules-content',
    'export-rules-button',
    'import-rules-button',
    'rules-file-input',
    'export-backup-button',
    'import-backup-button',
    'backup-file-input',
    'backup-content'
  ].forEach((id) => {
    els[id] = document.getElementById(id);
  });
}

function bindEvents() {
  document.querySelectorAll('.tab-button').forEach((button) => {
    button.addEventListener('click', () => switchView(button.dataset.view));
  });

  els['drop-zone'].addEventListener('click', () => els['file-input'].click());
  els['drop-zone'].addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      els['file-input'].click();
    }
  });
  els['drop-zone'].addEventListener('dragover', (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
    els['drop-zone'].classList.add('is-dragging');
  });
  els['drop-zone'].addEventListener('dragleave', () => {
    els['drop-zone'].classList.remove('is-dragging');
  });
  els['drop-zone'].addEventListener('drop', (event) => {
    event.preventDefault();
    els['drop-zone'].classList.remove('is-dragging');
    const file = event.dataTransfer.files && event.dataTransfer.files[0];
    if (file) handleCsvFile(file);
  });

  els['file-input'].addEventListener('change', (event) => {
    const file = event.target.files && event.target.files[0];
    if (file) handleCsvFile(file);
    event.target.value = '';
  });

  els['demo-data-button'].addEventListener('click', loadDemoPreview);
  els['import-continue-button'].addEventListener('click', () => {
    if (state.importPreview && state.importPreview.rows.length) {
      acceptImportPreview();
      return;
    }
    if (state.currentRows.length && getRitualStep() === 'import') {
      goToNaturalRitualStep();
      return;
    }
    els['file-input'].click();
  });
  els['clear-current-button'].addEventListener('click', clearCurrentReview);
  els['save-month-button'].addEventListener('click', saveCurrentMonth);
  els['copy-current-summary'].addEventListener('click', () => {
    copyText(buildMonthSummaryText(getCurrentMonthRecord()));
  });

  els['whiteboard-month-select'].addEventListener('change', (event) => {
    state.whiteboardMonthId = event.target.value;
    renderWhiteboard();
  });
  els['copy-whiteboard-button'].addEventListener('click', () => {
    copyText(buildMonthSummaryText(getWhiteboardMonth()));
  });
  els['print-whiteboard-button'].addEventListener('click', () => window.print());

  els['export-rules-button'].addEventListener('click', exportRules);
  els['import-rules-button'].addEventListener('click', () => els['rules-file-input'].click());
  els['rules-file-input'].addEventListener('change', (event) => {
    const file = event.target.files && event.target.files[0];
    if (file) importRules(file);
    event.target.value = '';
  });

  els['export-backup-button'].addEventListener('click', exportBackup);
  els['import-backup-button'].addEventListener('click', () => els['backup-file-input'].click());
  els['backup-file-input'].addEventListener('change', (event) => {
    const file = event.target.files && event.target.files[0];
    if (file) importBackup(file);
    event.target.value = '';
  });
}

function switchView(view) {
  state.activeView = view;
  document.querySelectorAll('.tab-button').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.view === view);
  });
  document.querySelectorAll('.view').forEach((section) => {
    section.classList.toggle('is-active', section.id === `view-${view}`);
  });
  renderAll();
}

function renderAll() {
  els['storage-status'].textContent = state.storageReady
    ? 'Local'
    : 'Local fallback';
  renderCurrentFrame();
  renderMonthlyStepper();
  renderImportPreview();
  renderReviewWorkbench();
  renderWhiteboardSelector();
  renderWhiteboard();
  renderYear();
  renderRules();
  renderBackupStatus();
  renderIcons();
}

function getNaturalRitualStep() {
  if (!state.currentRows.length) return 'import';
  const summary = computeSummary(state.currentRows);
  if (summary.uncategorizedCount > 0) return 'categorize';
  if (isCurrentReviewSaved()) return 'done';
  return 'reflect';
}

function getRitualStep() {
  if (state.ritualStep && isRitualStepReachable(state.ritualStep)) {
    return state.ritualStep;
  }
  state.ritualStep = '';
  return getNaturalRitualStep();
}

function isRitualStepReachable(step) {
  if (!RITUAL_STEPS.includes(step)) return false;
  if (step === 'import') return true;
  if (!state.currentRows.length) return false;

  const summary = computeSummary(state.currentRows);
  if (step === 'categorize') return true;
  if (step === 'reflect') return summary.uncategorizedCount === 0;
  if (step === 'done') return isCurrentReviewSaved();
  return false;
}

function navigateRitualStep(step) {
  if (!isRitualStepReachable(step)) return;
  state.ritualStep = step;
  persistCurrentReview();
  renderAll();
}

function goToNaturalRitualStep() {
  state.ritualStep = '';
  persistCurrentReview();
  renderAll();
}

function isCurrentReviewSaved() {
  const record = getCurrentMonthRecord();
  if (!record) return false;
  const saved = state.savedMonths.find((month) => month.id === record.id);
  return !!saved && getComparableMonthSnapshot(saved) === getComparableMonthSnapshot(record);
}

function getComparableMonthSnapshot(month) {
  return JSON.stringify({
    id: month.id || '',
    label: month.label || '',
    periodKey: month.periodKey || '',
    notes: month.notes || '',
    goal: month.goal || '',
    transactions: (month.transactions || []).map((row) => ({
      Date: row.Date || '',
      Amount: Number(row.Amount) || 0,
      Description: row.Description || '',
      Category: row.Category || ''
    }))
  });
}

function renderCurrentFrame() {
  const rowsForSummary = state.currentRows.length
    ? state.currentRows
    : (state.importPreview ? state.importPreview.rows.map((row) => ({ ...row, Category: categorizeOne(row) })) : []);
  const summary = computeSummary(rowsForSummary);
  const label = state.monthLabel || (state.currentRows.length ? deriveMonthLabel(state.currentRows) : 'This month');
  const monthOnly = label.replace(/\s+\d{4}$/, '');

  if (els['brand-period']) {
    els['brand-period'].textContent = label === 'This month' ? 'Local-first finance' : label;
  }
  if (els['ritual-eyebrow']) {
    els['ritual-eyebrow'].textContent = monthOnly === 'This month' ? 'The monthly ritual' : `The ${monthOnly} ritual`;
  }
  if (els['current-net-card']) {
    els['current-net-card'].className = `net-card ${summary.net < 0 ? 'is-negative' : ''}`;
    els['current-net-card'].innerHTML = `
      <span>Net this month</span>
      <strong>${summary.net >= 0 ? '+' : '-'}${formatMoney(Math.abs(summary.net))}</strong>
      <div>
        <small>In <b>${formatMoney(summary.income)}</b></small>
        <small>Out <b>${formatMoney(summary.expenses)}</b></small>
      </div>
    `;
  }

  const importStage = document.getElementById('import-stage');
  const reviewWorkbench = els['review-workbench'];
  const step = getRitualStep();
  if (importStage) importStage.hidden = step !== 'import';
  if (reviewWorkbench) reviewWorkbench.hidden = step === 'import';
}

function renderMonthlyStepper() {
  const stepper = document.getElementById('monthly-stepper');
  if (!stepper) return;

  const step = getRitualStep();
  const hasReview = state.currentRows.length > 0;
  const summary = computeSummary(state.currentRows || []);
  const steps = [
    { id: 'import', label: 'Import', detail: 'Bring in this month CSV', done: hasReview, active: step === 'import' },
    { id: 'categorize', label: 'Categorize', detail: 'Tidy up the unknowns', done: hasReview && summary.uncategorizedCount === 0, active: step === 'categorize' },
    { id: 'reflect', label: 'Reflect', detail: 'Talk it over, write it down', done: isCurrentReviewSaved(), active: step === 'reflect' },
    { id: 'done', label: 'Done', detail: 'Save and celebrate', done: isCurrentReviewSaved(), active: step === 'done' }
  ];

  stepper.innerHTML = `
    <ol>
      ${steps.map((item, index) => `
        <li class="${item.done ? 'is-done' : ''} ${item.active ? 'is-active' : ''} ${isRitualStepReachable(item.id) ? 'is-reachable' : 'is-locked'}">
          <button class="ritual-step-button" type="button" data-ritual-step="${item.id}" ${isRitualStepReachable(item.id) ? '' : 'disabled'} ${item.active ? 'aria-current="step"' : ''}>
            <span class="step-number">${item.done ? iconHtml('check') : index + 1}</span>
            <span>
              <strong>${item.label}</strong>
              <small>${item.detail}</small>
            </span>
          </button>
        </li>
      `).join('')}
    </ol>
  `;

  stepper.querySelectorAll('[data-ritual-step]').forEach((button) => {
    button.addEventListener('click', () => navigateRitualStep(button.dataset.ritualStep));
  });
}

// ==== CSV ADAPTER HELPERS ====

function normalizeAmount(raw) {
  if (raw == null) return 0;
  let value = String(raw).trim();
  const parenNeg = /^\(.*\)$/.test(value);
  value = value.replace(/[,$]/g, '').replace(/[()]/g, '');
  const number = parseFloat(value || '0');
  if (Number.isNaN(number)) return 0;
  return parenNeg ? -Math.abs(number) : number;
}

function normalizeDate(raw) {
  if (!raw) return '';
  const value = String(raw).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const mdy = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value);
  if (mdy) {
    const mm = mdy[1].padStart(2, '0');
    const dd = mdy[2].padStart(2, '0');
    const yyyy = mdy[3];
    return `${yyyy}-${mm}-${dd}`;
  }
  return value;
}

function cleanDesc(desc) {
  return String(desc || '')
    .replace(/PURCHASE AUTHORIZED ON \d{2}\/\d{2}/i, '')
    .replace(/CARD \d+/i, '')
    .replace(/[^a-z0-9/&.' -]/gi, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .toUpperCase();
}

function detectProfile(firstRow) {
  if (!firstRow || firstRow.length < 3) return 'Unknown';

  const c0 = cleanCell(firstRow[0]);
  const c1 = cleanCell(firstRow[1]);
  const c2 = cleanCell(firstRow[2]);
  const c3 = cleanCell(firstRow[3]);
  const c4 = cleanCell(firstRow[4]);

  if (c0.toLowerCase() === 'date' && c1.toLowerCase() === 'transaction' &&
      c2.toLowerCase() === 'name' && c3.toLowerCase() === 'memo' &&
      c4.toLowerCase() === 'amount') {
    return 'USBank_WithHeaders';
  }

  if (c0.toLowerCase() === 'date' && c1.toLowerCase() === 'description' &&
      c2.toLowerCase() === 'amount' && c3.toLowerCase().replace(/\s/g, '') === 'check#' &&
      c4.toLowerCase() === 'status') {
    return 'WellsFargo_WithHeaders';
  }

  const looksMDY = /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(c0);
  if (looksMDY && c2 === '*') {
    return 'YourBank_NoHeader_5Cols';
  }

  const looksISO = /^\d{4}-\d{2}-\d{2}$/.test(c0);
  if (looksISO && firstRow.length >= 5) {
    return 'USBank_NoHeaderBody';
  }

  return 'Unknown';
}

function cleanCell(value) {
  return String(value || '').replace(/"/g, '').trim();
}

async function handleCsvFile(file) {
  if (!window.Papa) {
    alert('CSV parser did not load. Check your internet connection and try again.');
    return;
  }

  try {
    const rows = await parseCsv(file);
    const rawRows = rows.filter((row) => Array.isArray(row) && row.some((cell) => String(cell || '').trim()));
    const detectedProfile = detectProfile(rawRows[0]);
    const mapped = mapRowsForProfile(rawRows, detectedProfile);
    state.importPreview = {
      source: 'csv',
      fileName: file.name,
      rawRows,
      detectedProfile,
      selectedProfile: detectedProfile,
      rows: mapped.rows,
      issues: mapped.issues
    };
    state.ritualStep = 'import';
    persistCurrentReview();
    renderAll();
    showToast(`Previewed ${mapped.rows.length} transactions from ${file.name}.`);
  } catch (error) {
    console.error(error);
    alert('Could not read that CSV. Try a fresh export or a redacted sample.');
  }
}

function parseCsv(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: false,
      skipEmptyLines: true,
      complete: (result) => resolve(result.data || []),
      error: reject
    });
  });
}

function mapRowsForProfile(rawRows, profile) {
  let rows = rawRows.slice();
  if (profile === 'USBank_WithHeaders' || profile === 'WellsFargo_WithHeaders') {
    rows = rows.slice(1);
  } else if (isHeaderLikeRow(rows[0])) {
    rows = rows.slice(1);
  }

  const issues = [];
  const mapped = rows.map((row, index) => {
    const c0 = row[0];
    const c1 = row[1];
    const c2 = row[2];
    const c3 = row[3];
    const c4 = row[4];

    let next;
    if (profile === 'YourBank_NoHeader_5Cols') {
      next = {
        Date: normalizeDate(c0),
        Amount: normalizeAmount(c1),
        Description: cleanDesc(c4)
      };
    } else if (profile === 'WellsFargo_WithHeaders') {
      next = {
        Date: normalizeDate(c0),
        Amount: normalizeAmount(c2),
        Description: cleanDesc(c1)
      };
    } else if (profile === 'USBank_WithHeaders' || profile === 'USBank_NoHeaderBody') {
      next = {
        Date: normalizeDate(c0),
        Amount: normalizeAmount(c4),
        Description: cleanDesc(`${c2 || ''} ${c3 || ''}`)
      };
    } else {
      next = {
        Date: normalizeDate(c0),
        Amount: normalizeAmount(c1),
        Description: cleanDesc(`${c2 || ''} ${c3 || ''} ${c4 || ''}`)
      };
    }

    if (!next.Date || !next.Description) {
      issues.push(`Row ${index + 1} may be missing a date or description.`);
    }
    return next;
  }).filter((row) => row.Date || row.Description || row.Amount !== 0);

  return { rows: mapped, issues };
}

function isHeaderLikeRow(row) {
  if (!row) return false;
  return row.some((cell) => String(cell || '').trim().toLowerCase() === 'amount') &&
    row.some((cell) => String(cell || '').trim().toLowerCase() === 'date');
}

function loadDemoPreview() {
  state.importPreview = {
    source: 'demo',
    fileName: 'Fake demo data',
    rawRows: [],
    detectedProfile: 'Demo',
    selectedProfile: 'Demo',
    rows: DEMO_ROWS.map((row) => ({ ...row, Description: cleanDesc(row.Description) })),
    issues: []
  };
  state.ritualStep = 'import';
  persistCurrentReview();
  renderAll();
  showToast('Loaded fake demo transactions for preview.');
}

function renderImportPreview() {
  const container = els['import-preview'];
  const preview = state.importPreview;

  if (!preview) {
    if (state.currentRows.length && getRitualStep() === 'import') {
      const summary = computeSummary(state.currentRows);
      container.className = 'import-preview-slot';
      container.innerHTML = `
        <div class="accepted-import-card">
          <div>
            <h3>Current import is loaded</h3>
            <p>${summary.transactionCount} transactions are in this monthly review. Drop or choose a new CSV above to replace them.</p>
          </div>
          <div class="button-row">
            <button class="secondary-button" type="button" id="choose-replacement-import">${iconHtml('upload')}Choose another CSV</button>
            <button class="primary-button" type="button" id="continue-current-review"><span>Continue review</span>${iconHtml('arrow-right')}</button>
          </div>
        </div>
      `;
      els['import-continue-button'].innerHTML = `<span>Continue review</span>${iconHtml('arrow-right')}`;
      document.getElementById('choose-replacement-import').addEventListener('click', () => els['file-input'].click());
      document.getElementById('continue-current-review').addEventListener('click', goToNaturalRitualStep);
      renderIcons();
      return;
    }

    container.className = 'import-preview-slot is-empty';
    container.innerHTML = '';
    els['import-continue-button'].innerHTML = `<span>Continue</span>${iconHtml('arrow-right')}`;
    return;
  }

  container.className = 'import-preview-slot';
  els['import-continue-button'].innerHTML = `<span>Use this import</span>${iconHtml('arrow-right')}`;
  const summary = computeSummary(preview.rows.map((row) => ({ ...row, Category: categorizeOne(row) })));
  const issueText = preview.issues.length
    ? `${preview.issues.length} possible mapping issue${preview.issues.length === 1 ? '' : 's'}`
    : 'No obvious mapping issues';
  const profileChoices = preview.source === 'demo' ? ['Demo'] : SELECTABLE_PROFILES;
  const profileOptions = profileChoices.map((profile) => {
    const selected = profile === preview.selectedProfile ? 'selected' : '';
    const label = profile === 'Demo' ? 'Demo data' : PROFILE_LABELS[profile];
    return `<option value="${profile}" ${selected}>${label}</option>`;
  }).join('');

  container.innerHTML = `
    <div class="preview-heading-row">
      <div>
        <h3>Preview before reviewing</h3>
        <p>${preview.rows.length} transactions detected. Confirm this looks right, then continue.</p>
      </div>
      <span class="mini-pill">${escapeHtml(preview.detectedProfile === 'Demo' ? 'Demo data' : PROFILE_LABELS[preview.detectedProfile] || 'Unknown')}</span>
    </div>
    <div class="month-form">
      <label>
        Detected profile
        <input value="${escapeHtml(preview.detectedProfile === 'Demo' ? 'Demo data' : PROFILE_LABELS[preview.detectedProfile] || 'Unknown')}" readonly />
      </label>
      <label>
        Use profile
        <select id="preview-profile-select" ${preview.source === 'demo' ? 'disabled' : ''}>${profileOptions}</select>
      </label>
      <label>
        File
        <input value="${escapeHtml(preview.fileName)}" readonly />
      </label>
      <label>
        Status
        <input value="${escapeHtml(issueText)}" readonly />
      </label>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Date</th><th>Amount</th><th>Description</th><th>Guess</th></tr>
        </thead>
        <tbody id="preview-sample-body"></tbody>
      </table>
    </div>
    <div class="button-row preview-actions">
      <button class="primary-button" type="button" id="accept-import-button">${iconHtml('arrow-right')}Accept into review</button>
      ${preview.source === 'demo' ? `<button class="secondary-button" type="button" id="add-demo-history-button">${iconHtml('database')}Add sample saved months</button>` : ''}
    </div>
  `;

  const tbody = document.getElementById('preview-sample-body');
  preview.rows.slice(0, 8).forEach((row) => {
    const tr = document.createElement('tr');
    tr.appendChild(textCell(row.Date));
    tr.appendChild(textCell(formatSignedMoney(row.Amount), row.Amount >= 0 ? 'amount-positive' : 'amount-negative'));
    tr.appendChild(textCell(row.Description));
    tr.appendChild(textCell(categorizeOne(row)));
    tbody.appendChild(tr);
  });

  const profileSelect = document.getElementById('preview-profile-select');
  if (profileSelect) {
    profileSelect.addEventListener('change', (event) => {
      const mapped = mapRowsForProfile(preview.rawRows, event.target.value);
      state.importPreview = {
        ...preview,
        selectedProfile: event.target.value,
        rows: mapped.rows,
        issues: mapped.issues
      };
      renderImportPreview();
    });
  }

  document.getElementById('accept-import-button').addEventListener('click', acceptImportPreview);
  const demoHistoryButton = document.getElementById('add-demo-history-button');
  if (demoHistoryButton) {
    demoHistoryButton.addEventListener('click', addDemoHistory);
  }
  renderIcons();
}

function acceptImportPreview() {
  if (!state.importPreview || !state.importPreview.rows.length) {
    alert('There are no transactions to accept.');
    return;
  }
  if (state.currentRows.length && !confirm('Replace the current monthly review with this import? Your existing categories and notes for this draft will be reset.')) {
    return;
  }

  state.currentRows = state.importPreview.rows.map((row, index) => ({
    id: createTransactionId(row, index),
    Date: row.Date,
    Amount: Number(row.Amount) || 0,
    Description: cleanDesc(row.Description),
    Category: categorizeOne(row)
  }));
  state.monthLabel = deriveMonthLabel(state.currentRows);
  state.monthNotes = '';
  state.monthGoal = '';
  state.reviewFilter = getUncategorizedCount(state.currentRows) ? 'uncategorized' : 'all';
  state.importPreview = null;
  state.ritualStep = '';
  persistCurrentReview();
  renderAll();
  showToast('Transactions are ready to review.');
}

async function addDemoHistory() {
  for (const month of DEMO_HISTORY) {
    await saveMonthRecord(month);
  }
  state.savedMonths = await loadSavedMonths();
  if (!state.whiteboardMonthId && state.savedMonths.length) {
    state.whiteboardMonthId = state.savedMonths[state.savedMonths.length - 1].id;
  }
  renderAll();
  showToast('Added fake saved months for the Year and History views.');
}

// ==== REVIEW WORKBENCH ====

function renderReviewWorkbench() {
  const container = els['review-workbench'];
  const step = getRitualStep();
  if (!state.currentRows.length) {
    container.className = 'empty-state';
    container.innerHTML = `
      <div class="empty-state-stack">
        ${iconHtml('list-checks')}
        <strong>Your categorizing inbox will appear here.</strong>
        <span>Accept an import preview first. Then this section will show only what needs attention.</span>
      </div>
    `;
    els['save-month-button'].disabled = true;
    els['copy-current-summary'].disabled = true;
    renderIcons();
    return;
  }

  els['save-month-button'].disabled = false;
  els['copy-current-summary'].disabled = false;
  container.className = '';
  container.innerHTML = '';

  const summary = computeSummary(state.currentRows);
  if (step === 'categorize') {
    renderCategorizeStage(container, summary);
  } else if (step === 'reflect') {
    renderReflectStage(container, summary);
  } else {
    renderDoneStage(container, summary);
  }
  renderIcons();
}

function renderCategorizeStage(container, summary) {
  const uncategorizedRows = state.currentRows
    .filter((row) => row.Category === 'Uncategorized' && row.Amount < 0)
    .sort((a, b) => String(b.Date || '').localeCompare(String(a.Date || '')));
  const percent = summary.transactionCount
    ? Math.round((summary.reviewedCount / summary.transactionCount) * 100)
    : 0;
  const rulePlaceholder = getTopKeywordSuggestions(uncategorizedRows.map((row) => row.Description), 1)[0] || 'AMAZON';

  container.innerHTML = `
    <section class="ritual-card wide-card">
      <div class="stage-heading inline-heading">
        <div>
          <h2>${uncategorizedRows.length ? 'A few need a category' : 'Everything has a category'}</h2>
          <p>${uncategorizedRows.length} of ${summary.transactionCount} transactions to tidy up.</p>
        </div>
        <div class="inline-progress">
          <span>${summary.reviewedCount} / ${summary.transactionCount}</span>
          <div class="progress-track"><div class="progress-fill" style="width: ${percent}%;"></div></div>
        </div>
      </div>
      <div class="category-task-list" id="category-task-list"></div>
      <details class="inline-rule-card" ${uncategorizedRows.length ? '' : 'hidden'}>
        <summary>
          <span>Teach a recurring merchant</span>
          <small>Optional</small>
        </summary>
        <div class="inline-rule-form">
          <label>Merchant keyword<input id="review-rule-keyword" placeholder="Example: ${escapeHtml(rulePlaceholder)}" /></label>
          <label>Category<select id="review-rule-category">${categoryOptionsHtml('Shopping', false)}</select></label>
          <label>New category<input id="review-rule-category-name" placeholder="Optional" /></label>
          <button class="primary-button" type="button" id="review-add-rule-button">${iconHtml('plus')}Add rule</button>
        </div>
      </details>
      <div class="stage-actions align-between">
        <button class="ghost-button" type="button" id="categorize-replace-button">Replace import</button>
        <button class="primary-button" type="button" id="categorize-reflect-button" ${uncategorizedRows.length ? 'disabled' : ''}>
          <span>All sorted, reflect</span>${iconHtml('arrow-right')}
        </button>
      </div>
    </section>
  `;

  const list = document.getElementById('category-task-list');
  uncategorizedRows.forEach((row) => {
    const item = document.createElement('div');
    item.className = 'category-task-row';
    item.innerHTML = `
      <span>${escapeHtml(row.Date || '')}</span>
      <strong class="${row.Amount < 0 ? 'amount-negative' : 'amount-positive'}">${formatSignedMoney(row.Amount)}</strong>
      <span>${escapeHtml(row.Description || '')}</span>
      <span class="task-category-actions">
        <select class="quick-category-select" data-id="${escapeHtml(row.id)}">
          <option value="">Choose category...</option>
          ${categoryOptionsHtml('', false)}
        </select>
        <button class="secondary-button one-time-button" type="button" data-id="${escapeHtml(row.id)}">${iconHtml('sparkles')}One-time</button>
      </span>
    `;
    list.appendChild(item);
  });

  if (!uncategorizedRows.length) {
    list.innerHTML = `
      <div class="empty-state compact-empty">
        <div class="empty-state-stack">
          ${iconHtml('circle-check')}
          <strong>You are caught up.</strong>
          <span>Move on to reflect and save the month.</span>
        </div>
      </div>
    `;
  }

  document.querySelectorAll('.quick-category-select').forEach((select) => {
    select.addEventListener('change', (event) => {
      if (!event.target.value) return;
      updateRowCategory(event.target.dataset.id, event.target.value);
    });
  });

  document.querySelectorAll('.one-time-button').forEach((button) => {
    button.addEventListener('click', () => {
      updateRowCategory(button.dataset.id, 'One-Time Expenses');
    });
  });

  bindInlineReviewRuleForm();

  document.getElementById('categorize-replace-button').addEventListener('click', () => {
    clearCurrentReview();
  });
  document.getElementById('categorize-reflect-button').addEventListener('click', () => navigateRitualStep('reflect'));

  appendAllTransactionsDrawer(container, false);
}

function bindInlineReviewRuleForm() {
  const addButton = document.getElementById('review-add-rule-button');
  if (!addButton) return;

  addButton.addEventListener('click', () => {
    const keywordInput = document.getElementById('review-rule-keyword');
    const categorySelect = document.getElementById('review-rule-category');
    const newCategoryInput = document.getElementById('review-rule-category-name');
    const keyword = keywordInput.value.trim().toUpperCase();
    const category = newCategoryInput.value.trim() || categorySelect.value;

    if (!keyword || keyword.length < 3) {
      alert('Enter a keyword with at least 3 characters.');
      return;
    }
    if (!category) {
      alert('Choose or enter a category.');
      return;
    }

    const hitCount = countMatchesInData(state.currentRows, keyword);
    const broad = hitCount > 0 && hitCount / state.currentRows.length > 0.3;
    if (RULE_STOPWORDS.has(keyword) || broad) {
      const ok = confirm(`"${keyword}" matches ${hitCount} transactions in this file. It may be too broad. Save it anyway?`);
      if (!ok) return;
    }

    const custom = getCustomCategories();
    custom[keyword] = category;
    saveCustomCategories(custom);
    recategorizeUnmanualRows();
    persistCurrentReview();
    renderAll();
    showToast(`Saved "${keyword}" as a category rule.`);
  });
}

function renderReflectStage(container, summary) {
  const categories = getExpenseCategories(state.currentRows);
  const max = Math.max(...categories.map((item) => item.total), 1);
  container.innerHTML = `
    <div class="reflect-layout">
      <section class="ritual-card">
        <h2>Where did the money go?</h2>
        <p>The big rocks first.</p>
        <ul class="reflect-category-list" id="reflect-category-list"></ul>
      </section>
      <aside class="ritual-card">
        <label>What stood out?<textarea id="month-notes-input" placeholder="Anything surprising, good or bad?">${escapeHtml(state.monthNotes)}</textarea></label>
        <label>One thing to try next month<textarea id="month-goal-input" placeholder="Small and specific.">${escapeHtml(state.monthGoal)}</textarea></label>
        <div class="stage-actions align-between">
          <button class="ghost-button" type="button" id="reflect-check-button">Check transactions</button>
          <button class="primary-button" type="button" id="reflect-save-button"><span>Save & finish</span>${iconHtml('arrow-right')}</button>
        </div>
      </aside>
    </div>
  `;

  const list = document.getElementById('reflect-category-list');
  categories.forEach((item) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <details>
        <summary>
          <span>${escapeHtml(item.category)}</span>
          <strong>${formatMoney(item.total)}</strong>
        </summary>
        <div class="bar-track"><div class="bar-fill" style="width: ${Math.round((item.total / max) * 100)}%;"></div></div>
        <div class="whiteboard-transactions">
          ${item.transactions.map((txn) => `
            <div class="whiteboard-transaction">
              <span>${escapeHtml(txn.Date || '')}</span>
              <strong>${escapeHtml(txn.Description || '')}</strong>
              <span class="amount-negative">${formatSignedMoney(txn.Amount)}</span>
            </div>
          `).join('')}
        </div>
      </details>
    `;
    list.appendChild(li);
  });

  if (!categories.length) {
    list.innerHTML = '<li>No expenses in this month.</li>';
  }

  bindReflectInputs();
  appendAllTransactionsDrawer(container, false);
  document.getElementById('reflect-check-button').addEventListener('click', () => {
    const drawer = container.querySelector('.transaction-drawer');
    if (drawer) drawer.open = true;
  });
  document.getElementById('reflect-save-button').addEventListener('click', saveCurrentMonth);
}

function renderDoneStage(container, summary) {
  const label = state.monthLabel || deriveMonthLabel(state.currentRows);
  const month = label.replace(/\s+\d{4}$/, '');
  container.innerHTML = `
    <section class="done-card">
      <span class="done-icon">${iconHtml('check')}</span>
      <h2>${escapeHtml(month)} is in the books.</h2>
      <p>You ended the month <strong>${formatMoney(Math.abs(summary.net))} ${summary.net >= 0 ? 'ahead' : 'behind'}</strong>. Saved locally.</p>
      <div class="button-row">
        <button class="secondary-button" type="button" id="done-copy-button">${iconHtml('copy')}Copy summary</button>
        <button class="secondary-button" type="button" id="done-history-button">${iconHtml('history')}View history</button>
      </div>
    </section>
  `;
  document.getElementById('done-copy-button').addEventListener('click', () => copyText(buildMonthSummaryText(getCurrentMonthRecord())));
  document.getElementById('done-history-button').addEventListener('click', () => switchView('whiteboard'));
}

function bindReflectInputs() {
  const notes = document.getElementById('month-notes-input');
  const goal = document.getElementById('month-goal-input');
  if (notes) {
    notes.addEventListener('input', (event) => {
      state.monthNotes = event.target.value;
      persistCurrentReview();
    });
  }
  if (goal) {
    goal.addEventListener('input', (event) => {
      state.monthGoal = event.target.value;
      persistCurrentReview();
    });
  }
}

function appendAllTransactionsDrawer(container, open) {
  const drawer = document.createElement('details');
  drawer.className = 'transaction-drawer';
  drawer.open = !!open;
  const drawerSummary = document.createElement('summary');
  drawerSummary.innerHTML = `
    <span>View or edit all transactions</span>
    <strong>${state.currentRows.length} transaction${state.currentRows.length === 1 ? '' : 's'}</strong>
  `;
  drawer.appendChild(drawerSummary);

  const controls = document.createElement('div');
  controls.className = 'bulk-actions drawer-bulk-actions';
  controls.innerHTML = `
    <label>Category<select id="bulk-category-select">${categoryOptionsHtml('One-Time Expenses', false)}</select></label>
    <label>New category<input id="bulk-new-category" placeholder="Optional" /></label>
    <label>Save as rule<input id="bulk-keyword-input" placeholder="Optional keyword" /></label>
    <div class="button-row">
      <button class="primary-button" type="button" id="bulk-assign-button">${iconHtml('check')}Assign selected</button>
      <button class="secondary-button" type="button" id="mark-one-time-button">${iconHtml('sparkles')}One-time selected</button>
      <button class="ghost-button" type="button" id="select-uncategorized-button">Select needs review</button>
      <button class="ghost-button" type="button" id="clear-selection-button">Clear</button>
    </div>
  `;
  drawer.appendChild(controls);

  const tableWrap = document.createElement('div');
  tableWrap.className = 'table-wrap';
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  thead.innerHTML = '<tr><th>Select</th><th>Date</th><th>Description</th><th>Amount</th><th>Category</th></tr>';
  table.appendChild(thead);
  const tbody = document.createElement('tbody');
  state.currentRows
    .slice()
    .sort((a, b) => String(a.Date).localeCompare(String(b.Date)))
    .forEach((row) => tbody.appendChild(buildTransactionRow(row)));
  table.appendChild(tbody);
  tableWrap.appendChild(table);
  drawer.appendChild(tableWrap);
  container.appendChild(drawer);
  bindTransactionDrawerControls();
}

function buildReviewHeadline(summary) {
  const section = document.createElement('section');
  section.className = `review-headline ${summary.net < 0 ? 'is-behind' : 'is-ahead'}`;
  const percent = summary.transactionCount
    ? Math.round((summary.reviewedCount / summary.transactionCount) * 100)
    : 0;
  const status = summary.net >= 0
    ? `This month is ${formatMoney(summary.net)} ahead.`
    : `This month is ${formatMoney(Math.abs(summary.net))} behind.`;

  section.innerHTML = `
    <div>
      <p class="eyebrow">Month headline</p>
      <span class="net-label">Net</span>
      <strong>${formatMoney(summary.net)}</strong>
      <p>${status}</p>
    </div>
    <div class="review-progress-card">
      <span>${summary.reviewedCount} of ${summary.transactionCount} categorized</span>
      <div class="progress-track"><div class="progress-fill" style="width: ${percent}%;"></div></div>
      <small>${summary.uncategorizedCount ? `${summary.uncategorizedCount} still need review` : 'Ready to reflect and save'}</small>
    </div>
  `;
  return section;
}

function buildMetrics(summary) {
  const grid = document.createElement('div');
  grid.className = 'metric-grid';
  [
    ['Income', formatMoney(summary.income)],
    ['Expenses', formatMoney(summary.expenses)],
    ['Categorized', `${summary.reviewedCount}/${summary.transactionCount}`],
    ['Needs review', String(summary.uncategorizedCount)]
  ].forEach(([label, value]) => {
    const metric = document.createElement('div');
    metric.className = `metric ${label === 'Expenses' ? 'expense-metric' : ''}`;
    const icons = {
      Income: 'trending-up',
      Expenses: 'trending-down',
      Categorized: 'list-checks',
      'Needs review': 'circle-check'
    };
    metric.innerHTML = `${iconHtml(icons[label] || 'circle-dot', 'metric-icon')}<span>${label}</span><strong>${value}</strong>`;
    grid.appendChild(metric);
  });
  return grid;
}

function getFilterTitle(filter) {
  if (filter === 'uncategorized') return 'Needs review inbox';
  if (filter === 'expenses') return 'Expense transactions';
  if (filter === 'income') return 'Income transactions';
  return 'All transactions';
}

function buildTransactionRow(row) {
  const template = document.getElementById('transaction-row-template');
  const tr = template.content.firstElementChild.cloneNode(true);
  const checkbox = tr.querySelector('.txn-check');
  const date = tr.querySelector('.txn-date');
  const description = tr.querySelector('.txn-description');
  const amount = tr.querySelector('.txn-amount');
  const category = tr.querySelector('.txn-category');

  checkbox.dataset.id = row.id;
  date.textContent = row.Date;
  description.textContent = row.Description;
  amount.textContent = formatSignedMoney(row.Amount);
  amount.classList.add(row.Amount >= 0 ? 'amount-positive' : 'amount-negative');
  category.innerHTML = categoryOptionsHtml(row.Category, false);
  category.dataset.id = row.id;
  category.addEventListener('change', (event) => {
    updateRowCategory(row.id, event.target.value);
  });

  return tr;
}

function bindTransactionDrawerControls() {
  const bulkAssignButton = document.getElementById('bulk-assign-button');
  if (!bulkAssignButton) return;

  bulkAssignButton.addEventListener('click', applyBulkAssignment);
  document.getElementById('mark-one-time-button').addEventListener('click', () => {
    document.getElementById('bulk-category-select').value = 'One-Time Expenses';
    document.getElementById('bulk-new-category').value = '';
    document.getElementById('bulk-keyword-input').value = '';
    applyBulkAssignment();
  });
  document.getElementById('select-uncategorized-button').addEventListener('click', () => {
    document.querySelectorAll('.txn-check').forEach((checkbox) => {
      const row = state.currentRows.find((txn) => txn.id === checkbox.dataset.id);
      checkbox.checked = !!row && row.Category === 'Uncategorized';
    });
    suggestKeywordForSelection();
  });
  document.getElementById('clear-selection-button').addEventListener('click', () => {
    document.querySelectorAll('.txn-check').forEach((checkbox) => {
      checkbox.checked = false;
    });
  });
  document.querySelectorAll('.txn-check').forEach((checkbox) => {
    checkbox.addEventListener('change', suggestKeywordForSelection);
  });
}

function getFilteredRows() {
  return state.currentRows
    .slice()
    .sort((a, b) => {
      if (a.Category === 'Uncategorized' && b.Category !== 'Uncategorized') return -1;
      if (a.Category !== 'Uncategorized' && b.Category === 'Uncategorized') return 1;
      return String(a.Date).localeCompare(String(b.Date));
    })
    .filter((row) => {
      if (state.reviewFilter === 'uncategorized') return row.Category === 'Uncategorized';
      if (state.reviewFilter === 'expenses') return row.Amount < 0;
      if (state.reviewFilter === 'income') return row.Amount > 0;
      return true;
    });
}

function updateRowCategory(id, category) {
  const row = state.currentRows.find((txn) => txn.id === id);
  if (!row) return;
  row.Category = category;
  persistCurrentReview();
  renderAll();
}

function applyBulkAssignment() {
  const selectedIds = Array.from(document.querySelectorAll('.txn-check:checked'))
    .map((checkbox) => checkbox.dataset.id);
  if (!selectedIds.length) {
    alert('Select at least one transaction first.');
    return;
  }

  const select = document.getElementById('bulk-category-select');
  const newCategory = document.getElementById('bulk-new-category').value.trim();
  const category = newCategory || select.value;
  if (!category) {
    alert('Choose or enter a category.');
    return;
  }

  const keyword = document.getElementById('bulk-keyword-input').value.trim().toUpperCase();
  selectedIds.forEach((id) => {
    const row = state.currentRows.find((txn) => txn.id === id);
    if (row) row.Category = category;
  });

  if (keyword) {
    const hitCount = countMatchesInData(state.currentRows, keyword);
    const broad = hitCount > 0 && hitCount / state.currentRows.length > 0.3;
    if (RULE_STOPWORDS.has(keyword) || broad) {
      const ok = confirm(`"${keyword}" matches ${hitCount} transactions in this file. It may be too broad. Save it anyway?`);
      if (!ok) {
        persistCurrentReview();
        renderAll();
        return;
      }
    }
    const custom = getCustomCategories();
    custom[keyword] = category;
    saveCustomCategories(custom);
    const rx = buildMatchRegex(keyword);
    state.currentRows.forEach((row) => {
      if (rx && rx.test(normalizeForMatching(row.Description))) {
        row.Category = category;
      }
    });
  }

  persistCurrentReview();
  renderAll();
  showToast(keyword ? `Assigned transactions and saved "${keyword}" as a rule.` : 'Assigned selected transactions.');
}

function suggestKeywordForSelection() {
  const input = document.getElementById('bulk-keyword-input');
  if (!input || input.value) return;
  const selectedDescriptions = Array.from(document.querySelectorAll('.txn-check:checked'))
    .map((checkbox) => {
      const row = state.currentRows.find((txn) => txn.id === checkbox.dataset.id);
      return row ? row.Description : '';
    })
    .filter(Boolean);
  const [suggestion] = getTopKeywordSuggestions(selectedDescriptions, 1);
  input.placeholder = suggestion
    ? `Optional rule suggestion: ${suggestion}`
    : 'Optional, example: AMAZON';
}

function clearCurrentReview() {
  if (state.currentRows.length && !confirm('Clear the current unsaved review? Saved months will stay in this browser.')) {
    return;
  }
  state.currentRows = [];
  state.importPreview = null;
  state.monthLabel = '';
  state.monthNotes = '';
  state.monthGoal = '';
  state.ritualStep = '';
  localStorage.removeItem(STORAGE_KEYS.currentReview);
  renderAll();
  showToast('Current review cleared.');
}

// ==== CATEGORIES AND RULES ====

function getCustomCategories() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.customCategories) || '{}');
  } catch (error) {
    console.warn('Could not parse custom categories.', error);
    return {};
  }
}

function saveCustomCategories(data) {
  localStorage.setItem(STORAGE_KEYS.customCategories, JSON.stringify(data));
}

function getAllRules() {
  return { ...BASE_RULES, ...getCustomCategories() };
}

function getCategoryNames() {
  return Array.from(new Set([
    ...BASE_CATEGORY_NAMES,
    ...Object.values(BASE_RULES),
    ...Object.values(getCustomCategories())
  ])).sort((a, b) => {
    if (a === 'Income') return -1;
    if (b === 'Income') return 1;
    if (a === 'Uncategorized') return 1;
    if (b === 'Uncategorized') return -1;
    return a.localeCompare(b);
  });
}

function categoryOptionsHtml(selected, includeUncategorized) {
  return getCategoryNames()
    .filter((category) => includeUncategorized || category !== 'Uncategorized')
    .map((category) => {
      const isSelected = category === selected ? 'selected' : '';
      return `<option value="${escapeHtml(category)}" ${isSelected}>${escapeHtml(category)}</option>`;
    })
    .join('');
}

function categorizeOne(row) {
  const amount = Number(row.Amount) || 0;
  if (amount > 0) return 'Income';

  const desc = normalizeForMatching(row.Description);
  const rules = getAllRules();
  const sortedKeywords = Object.keys(rules).sort((a, b) => b.length - a.length);
  for (const keyword of sortedKeywords) {
    const rx = buildMatchRegex(keyword);
    if (rx && rx.test(desc)) {
      return rules[keyword];
    }
  }
  return 'Uncategorized';
}

function normalizeForMatching(value) {
  return String(value || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function buildMatchRegex(keyword) {
  const normalized = normalizeForMatching(keyword);
  if (!normalized) return null;
  const escaped = normalized
    .split(' ')
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('\\s+');
  return new RegExp(`(?:^|\\s)${escaped}(?:\\s|$)`, 'i');
}

function tokenizeDesc(desc) {
  return normalizeForMatching(desc).split(' ').filter(Boolean);
}

function extractMerchantCandidates(desc) {
  const tokens = tokenizeDesc(desc);
  const filtered = tokens.filter((token) =>
    token.length >= 3 &&
    !/^\d+$/.test(token) &&
    !RULE_STOPWORDS.has(token)
  );
  return Array.from(new Set(filtered));
}

function getTopKeywordSuggestions(selectedDescs, max = 8) {
  const counts = {};
  selectedDescs.forEach((desc) => {
    extractMerchantCandidates(desc).forEach((token) => {
      counts[token] = (counts[token] || 0) + 1;
    });
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([token]) => token)
    .slice(0, max);
}

function countMatchesInData(rows, keyword) {
  const rx = buildMatchRegex(keyword);
  if (!rx) return 0;
  return rows.reduce((count, row) => count + (rx.test(normalizeForMatching(row.Description)) ? 1 : 0), 0);
}

function renderRules() {
  const container = els['rules-content'];
  const custom = getCustomCategories();
  const entries = Object.entries(custom).sort((a, b) => a[0].localeCompare(b[0]));
  const baseCount = Object.keys(BASE_RULES).length;
  const summaryLine = document.getElementById('rules-summary-line');
  if (summaryLine) {
    summaryLine.textContent = `${entries.length} custom rule${entries.length === 1 ? '' : 's'} and ${baseCount} built-in rules apply to every import.`;
  }

  container.innerHTML = `
    <section class="panel">
      <h3>Add a rule</h3>
      <div class="rules-form">
        <label>Merchant keyword<input id="new-rule-keyword" placeholder="Example: AMAZON" /></label>
        <label>Category<select id="new-rule-category">${categoryOptionsHtml('Shopping', false)}</select></label>
        <label>New category<input id="new-rule-category-name" placeholder="Optional" /></label>
        <div class="button-row"><button class="primary-button" type="button" id="add-rule-button">${iconHtml('plus')}Add rule</button></div>
      </div>
    </section>
    <section class="panel" style="margin-top: 1rem;">
      <h3>Custom merchant rules</h3>
      <div id="custom-rules-table"></div>
    </section>
  `;

  document.getElementById('add-rule-button').addEventListener('click', () => {
    const keyword = document.getElementById('new-rule-keyword').value.trim().toUpperCase();
    const chosen = document.getElementById('new-rule-category').value;
    const newCategory = document.getElementById('new-rule-category-name').value.trim();
    if (!keyword || keyword.length < 3) {
      alert('Enter a keyword with at least 3 characters.');
      return;
    }
    const next = getCustomCategories();
    next[keyword] = newCategory || chosen;
    saveCustomCategories(next);
    recategorizeUnmanualRows();
    persistCurrentReview();
    renderAll();
    showToast(`Saved "${keyword}" as a category rule.`);
  });

  const tableTarget = document.getElementById('custom-rules-table');
  if (!entries.length) {
    tableTarget.className = 'empty-state';
    tableTarget.textContent = 'No custom rules yet. Add one while reviewing transactions or from this screen.';
    return;
  }

  tableTarget.className = 'table-wrap';
  const table = document.createElement('table');
  table.innerHTML = '<thead><tr><th>Keyword</th><th>Category</th><th>Action</th></tr></thead>';
  const tbody = document.createElement('tbody');
  entries.forEach(([keyword, category]) => {
    const row = document.createElement('tr');
    row.appendChild(textCell(keyword));
    row.appendChild(textCell(category));
    const action = document.createElement('td');
    const deleteButton = document.createElement('button');
    deleteButton.className = 'danger-button';
    deleteButton.type = 'button';
    deleteButton.innerHTML = `${iconHtml('trash-2')}Delete`;
    deleteButton.addEventListener('click', () => {
      const next = getCustomCategories();
      delete next[keyword];
      saveCustomCategories(next);
      recategorizeUnmanualRows();
      persistCurrentReview();
      renderAll();
      showToast(`Deleted "${keyword}".`);
    });
    action.appendChild(deleteButton);
    row.appendChild(action);
    tbody.appendChild(row);
  });
  table.appendChild(tbody);
  tableTarget.appendChild(table);
}

function recategorizeUnmanualRows() {
  state.currentRows = state.currentRows.map((row) => ({
    ...row,
    Category: row.Category === 'Uncategorized' || row.Amount > 0 ? categorizeOne(row) : row.Category
  }));
}

function exportRules() {
  downloadJson('money-monthly-review-rules.json', {
    app: 'Money Monthly Review',
    type: 'rules',
    exportedAt: new Date().toISOString(),
    customCategories: getCustomCategories()
  });
}

async function importRules(file) {
  try {
    const data = await readJsonFile(file);
    const incoming = data.customCategories || data;
    if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) {
      throw new Error('Invalid rules file.');
    }
    saveCustomCategories({ ...getCustomCategories(), ...incoming });
    recategorizeUnmanualRows();
    persistCurrentReview();
    renderAll();
    showToast('Imported custom category rules.');
  } catch (error) {
    alert(`Could not import rules: ${error.message}`);
  }
}

// ==== SAVED MONTHS ====

async function openDatabase() {
  if (!window.indexedDB) return null;
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(MONTH_STORE)) {
        db.createObjectStore(MONTH_STORE, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function idbRequest(storeName, mode, action) {
  return new Promise((resolve, reject) => {
    if (!state.db) {
      reject(new Error('IndexedDB unavailable.'));
      return;
    }
    const transaction = state.db.transaction(storeName, mode);
    const store = transaction.objectStore(storeName);
    const request = action(store);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function loadSavedMonths() {
  if (state.db) {
    const months = await idbRequest(MONTH_STORE, 'readonly', (store) => store.getAll());
    return sortMonths(months || []);
  }
  try {
    return sortMonths(JSON.parse(localStorage.getItem('money-monthly-review-months') || '[]'));
  } catch (error) {
    return [];
  }
}

async function saveMonthRecord(month) {
  if (state.db) {
    await idbRequest(MONTH_STORE, 'readwrite', (store) => store.put(month));
  } else {
    const months = await loadSavedMonths();
    const next = months.filter((item) => item.id !== month.id).concat(month);
    localStorage.setItem('money-monthly-review-months', JSON.stringify(sortMonths(next)));
  }
}

async function deleteMonthRecord(id) {
  if (state.db) {
    await idbRequest(MONTH_STORE, 'readwrite', (store) => store.delete(id));
  } else {
    const months = await loadSavedMonths();
    localStorage.setItem('money-monthly-review-months', JSON.stringify(months.filter((month) => month.id !== id)));
  }
}

async function saveCurrentMonth() {
  if (!state.currentRows.length) {
    alert('Import transactions before saving a month.');
    return;
  }

  const labelInput = document.getElementById('current-month-label');
  const notesInput = document.getElementById('month-notes-input');
  const goalInput = document.getElementById('month-goal-input');
  state.monthLabel = (labelInput && labelInput.value.trim()) || deriveMonthLabel(state.currentRows);
  state.monthNotes = notesInput ? notesInput.value.trim() : state.monthNotes;
  state.monthGoal = goalInput ? goalInput.value.trim() : state.monthGoal;

  const record = getCurrentMonthRecord();
  const exists = state.savedMonths.some((month) => month.id === record.id);
  if (exists && !confirm(`${record.label} is already saved. Replace it with this review?`)) {
    return;
  }

  await saveMonthRecord(record);
  state.savedMonths = await loadSavedMonths();
  state.whiteboardMonthId = record.id;
  state.ritualStep = 'done';
  persistCurrentReview();
  renderAll();
  showToast(`Saved ${record.label}.`);
}

function getCurrentMonthRecord() {
  if (!state.currentRows.length) return null;
  const periodKey = derivePeriodKey(state.currentRows);
  const label = state.monthLabel || deriveMonthLabel(state.currentRows);
  const id = periodKey || slugify(label);
  return {
    id,
    label,
    periodKey,
    savedAt: new Date().toISOString(),
    notes: state.monthNotes || '',
    goal: state.monthGoal || '',
    transactions: state.currentRows.map((row) => ({ ...row })),
    summary: computeSummary(state.currentRows),
    categoryTotals: computeCategoryTotals(state.currentRows)
  };
}

function restoreCurrentReview() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.currentReview) || 'null');
    if (!saved) return;
    state.currentRows = Array.isArray(saved.rows) ? saved.rows : [];
    state.monthLabel = saved.monthLabel || '';
    state.monthNotes = saved.monthNotes || '';
    state.monthGoal = saved.monthGoal || '';
    state.reviewFilter = saved.reviewFilter || 'uncategorized';
    state.ritualStep = saved.ritualStep || '';
  } catch (error) {
    console.warn('Could not restore current review.', error);
  }
}

function persistCurrentReview() {
  localStorage.setItem(STORAGE_KEYS.currentReview, JSON.stringify({
    rows: state.currentRows,
    monthLabel: state.monthLabel,
    monthNotes: state.monthNotes,
    monthGoal: state.monthGoal,
    reviewFilter: state.reviewFilter,
    ritualStep: state.ritualStep
  }));
}

function sortMonths(months) {
  return months.slice().sort((a, b) => {
    const aKey = a.periodKey || a.id || '';
    const bKey = b.periodKey || b.id || '';
    return aKey.localeCompare(bKey);
  });
}

function renderWhiteboardSelector() {
  const select = els['whiteboard-month-select'];
  select.innerHTML = '';

  if (state.currentRows.length) {
    const option = document.createElement('option');
    option.value = 'current';
    option.textContent = `${state.monthLabel || deriveMonthLabel(state.currentRows)} (current review)`;
    select.appendChild(option);
  }

  state.savedMonths.slice().reverse().forEach((month) => {
    const option = document.createElement('option');
    option.value = month.id;
    option.textContent = month.label;
    select.appendChild(option);
  });

  if (!state.whiteboardMonthId) {
    state.whiteboardMonthId = state.currentRows.length
      ? 'current'
      : (state.savedMonths[state.savedMonths.length - 1] || {}).id || '';
  }
  select.value = state.whiteboardMonthId;
  select.disabled = !select.options.length;
}

function getWhiteboardMonth() {
  if (state.whiteboardMonthId === 'current') return getCurrentMonthRecord();
  return state.savedMonths.find((month) => month.id === state.whiteboardMonthId) ||
    (state.currentRows.length ? getCurrentMonthRecord() : state.savedMonths[state.savedMonths.length - 1]) ||
    null;
}

function renderWhiteboard() {
  const container = els['whiteboard-content'];
  const month = getWhiteboardMonth();
  const monthsForCards = state.savedMonths.slice().reverse();
  if (!month && !monthsForCards.length) {
    container.className = 'empty-state';
    container.innerHTML = `
      <div class="empty-state-stack">
        ${iconHtml('archive')}
        <strong>No saved monthly reviews yet.</strong>
        <span>Finish and save This Month to build a history you can revisit.</span>
      </div>
    `;
    renderIcons();
    return;
  }

  container.className = '';
  const cardsHtml = monthsForCards.length ? `
    <div class="history-card-grid">
      ${monthsForCards.map((saved) => {
        const savedSummary = saved.summary || computeSummary(saved.transactions || []);
        return `
          <button class="history-card ${saved.id === state.whiteboardMonthId ? 'is-selected' : ''}" type="button" data-month-id="${escapeHtml(saved.id)}">
            <strong>${escapeHtml(saved.label)}</strong>
            <span class="${savedSummary.net < 0 ? 'amount-negative' : 'amount-positive'}">${savedSummary.net >= 0 ? '+' : '-'}${formatMoney(Math.abs(savedSummary.net))}</span>
            <small>${savedSummary.transactionCount} transactions</small>
          </button>
        `;
      }).join('')}
    </div>
  ` : '';

  if (!month) {
    container.innerHTML = cardsHtml;
    bindHistoryCards();
    renderIcons();
    return;
  }

  const summary = month.summary || computeSummary(month.transactions || []);
  const expenseCategories = getExpenseCategories(month.transactions || []);
  const accountedExpenses = expenseCategories.reduce((sum, item) => sum + item.total, 0);
  const insights = buildInsights(month);
  container.innerHTML = `
    ${cardsHtml}
    <div class="whiteboard-layout">
      <section class="whiteboard-main">
        <p class="eyebrow">Ready to discuss</p>
        <h3>${escapeHtml(month.label)}</h3>
        <div class="metric-grid">
          <div class="metric">${iconHtml('trending-up', 'metric-icon')}<span>Income</span><strong>${formatMoney(summary.income)}</strong></div>
          <div class="metric expense-metric">${iconHtml('trending-down', 'metric-icon')}<span>Expenses</span><strong>${formatMoney(summary.expenses)}</strong></div>
          <div class="metric">${iconHtml('wallet-cards', 'metric-icon')}<span>Net</span><strong>${formatMoney(summary.net)}</strong></div>
          <div class="metric neutral-metric">${iconHtml('circle-check', 'metric-icon')}<span>Unassigned</span><strong>${summary.uncategorizedCount}</strong></div>
        </div>
        <div class="whiteboard-section-heading">
          <div>
            <h4>Every expense category</h4>
            <p>${formatMoney(accountedExpenses)} accounted for across ${expenseCategories.length} categor${expenseCategories.length === 1 ? 'y' : 'ies'}.</p>
          </div>
          <strong>${formatMoney(summary.expenses)}</strong>
        </div>
        <ul class="whiteboard-list" id="whiteboard-category-list"></ul>
      </section>
      <aside class="panel">
        <h3>Notes</h3>
        <p>${escapeHtml(month.notes || 'No notes saved for this month.')}</p>
        <h3>Next step</h3>
        <p>${escapeHtml(month.goal || 'No next step saved yet.')}</p>
        <div id="whiteboard-insights"></div>
      </aside>
    </div>
  `;

  const list = document.getElementById('whiteboard-category-list');
  const max = Math.max(...expenseCategories.map((item) => item.total), 1);
  expenseCategories.forEach((item) => {
    const li = document.createElement('li');
    li.className = `whiteboard-category-item ${item.category === 'Uncategorized' ? 'is-unassigned' : ''}`;
    li.innerHTML = `
      <details>
        <summary>
          <span class="category-summary-main">
            <strong>${escapeHtml(item.category)}</strong>
            <span>${item.count} transaction${item.count === 1 ? '' : 's'}</span>
            <span class="bar-track"><span class="bar-fill" style="width: ${Math.round((item.total / max) * 100)}%;"></span></span>
          </span>
          <strong>${formatMoney(item.total)}</strong>
        </summary>
        <div class="whiteboard-transactions">
          ${item.transactions.map((txn) => `
            <div class="whiteboard-transaction">
              <span>${escapeHtml(txn.Date || '')}</span>
              <strong>${escapeHtml(txn.Description || '')}</strong>
              <span class="amount-negative">${formatSignedMoney(txn.Amount)}</span>
            </div>
          `).join('')}
        </div>
      </details>
    `;
    list.appendChild(li);
  });

  if (!expenseCategories.length) {
    const li = document.createElement('li');
    li.textContent = 'No expenses in this month.';
    list.appendChild(li);
  }

  const insightWrap = document.getElementById('whiteboard-insights');
  insights.forEach((insight) => {
    const div = document.createElement('div');
    div.className = 'insight';
    div.textContent = insight;
    insightWrap.appendChild(div);
  });
  bindHistoryCards();
  renderIcons();
}

function bindHistoryCards() {
  document.querySelectorAll('.history-card').forEach((card) => {
    card.addEventListener('click', () => {
      state.whiteboardMonthId = card.dataset.monthId;
      const select = els['whiteboard-month-select'];
      if (select) select.value = state.whiteboardMonthId;
      renderWhiteboard();
    });
  });
}

function renderYear() {
  const container = els['year-content'];
  if (!state.savedMonths.length) {
    container.className = 'empty-state';
    container.textContent = 'Saved months will appear here with year-to-date totals and simple trends.';
    return;
  }

  container.className = '';
  const latestYear = getLatestYear(state.savedMonths);
  const months = state.savedMonths.filter((month) => String(month.periodKey || '').startsWith(latestYear));
  const totals = months.reduce((acc, month) => {
    const summary = month.summary || computeSummary(month.transactions || []);
    acc.income += summary.income;
    acc.expenses += summary.expenses;
    acc.net += summary.net;
    return acc;
  }, { income: 0, expenses: 0, net: 0 });

  const topCategories = getTopExpenseCategories(months.flatMap((month) => month.transactions || []), 8);
  const recurring = getRecurringMerchants(months);
  container.innerHTML = `
    <div class="metric-grid">
      <div class="metric">${iconHtml('trending-up', 'metric-icon')}<span>${latestYear} income</span><strong>${formatMoney(totals.income)}</strong></div>
      <div class="metric expense-metric">${iconHtml('trending-down', 'metric-icon')}<span>${latestYear} expenses</span><strong>${formatMoney(totals.expenses)}</strong></div>
      <div class="metric">${iconHtml('wallet-cards', 'metric-icon')}<span>${latestYear} net</span><strong>${formatMoney(totals.net)}</strong></div>
      <div class="metric neutral-metric">${iconHtml('database', 'metric-icon')}<span>Saved months</span><strong>${months.length}</strong></div>
    </div>
    <div class="review-grid">
      <section class="panel">
        <h3>Income vs expenses</h3>
        <ul class="trend-list" id="monthly-trend-list"></ul>
      </section>
      <section class="panel">
        <h3>Top categories</h3>
        <ul class="trend-list" id="year-category-list"></ul>
      </section>
    </div>
    <div class="review-grid" style="margin-top: 1rem;">
      <section class="panel">
        <h3>Recurring merchants</h3>
        <ul class="trend-list" id="recurring-list"></ul>
      </section>
      <section class="panel">
        <h3>Saved months</h3>
        <ul class="saved-months-list" id="saved-month-list"></ul>
      </section>
    </div>
  `;

  const maxExpense = Math.max(...months.map((month) => (month.summary || computeSummary(month.transactions || [])).expenses), 1);
  const trendList = document.getElementById('monthly-trend-list');
  months.forEach((month) => {
    const summary = month.summary || computeSummary(month.transactions || []);
    const li = document.createElement('li');
    li.className = 'trend-item';
    li.innerHTML = `
      <div>
        <strong>${escapeHtml(month.label)}</strong>
        <div class="bar-track"><div class="bar-fill" style="width: ${Math.round((summary.expenses / maxExpense) * 100)}%;"></div></div>
      </div>
      <span>${formatMoney(summary.income)} in / ${formatMoney(summary.expenses)} out</span>
    `;
    trendList.appendChild(li);
  });

  renderSimpleList(document.getElementById('year-category-list'), topCategories, (item) => `${item.category}: ${formatMoney(item.total)}`);
  renderSimpleList(document.getElementById('recurring-list'), recurring, (item) => `${item.name}: ${item.monthCount} months, ${formatMoney(item.total)} total`);

  const savedList = document.getElementById('saved-month-list');
  state.savedMonths.slice().reverse().forEach((month) => {
    const li = document.createElement('li');
    li.className = 'saved-month-item';
    const label = document.createElement('strong');
    label.textContent = month.label;
    const actions = document.createElement('div');
    actions.className = 'button-row';
    const openButton = document.createElement('button');
    openButton.className = 'secondary-button';
    openButton.type = 'button';
    openButton.innerHTML = `${iconHtml('folder-open')}Open`;
    openButton.addEventListener('click', () => {
      state.whiteboardMonthId = month.id;
      switchView('whiteboard');
    });
    const deleteButton = document.createElement('button');
    deleteButton.className = 'danger-button';
    deleteButton.type = 'button';
    deleteButton.innerHTML = `${iconHtml('trash-2')}Delete`;
    deleteButton.addEventListener('click', async () => {
      if (!confirm(`Delete ${month.label} from this browser?`)) return;
      await deleteMonthRecord(month.id);
      state.savedMonths = await loadSavedMonths();
      if (state.whiteboardMonthId === month.id) state.whiteboardMonthId = '';
      renderAll();
      showToast(`Deleted ${month.label}.`);
    });
    actions.appendChild(openButton);
    actions.appendChild(deleteButton);
    li.appendChild(label);
    li.appendChild(actions);
    savedList.appendChild(li);
  });
  renderIcons();
}

function renderSimpleList(list, items, format) {
  if (!items.length) {
    const li = document.createElement('li');
    li.textContent = 'Nothing to show yet.';
    list.appendChild(li);
    return;
  }
  items.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'trend-item';
    li.textContent = format(item);
    list.appendChild(li);
  });
}

function buildInsights(month) {
  const insights = [];
  const summary = month.summary || computeSummary(month.transactions || []);
  if (summary.uncategorizedCount > 0) {
    insights.push(`${summary.uncategorizedCount} transaction${summary.uncategorizedCount === 1 ? '' : 's'} still need a category before this is fully ready.`);
  }
  insights.push(summary.net >= 0
    ? `This month ended ${formatMoney(summary.net)} ahead.`
    : `This month ended ${formatMoney(Math.abs(summary.net))} behind.`);

  const comparisons = compareToAverages(month);
  insights.push(...comparisons.slice(0, 2));
  return insights;
}

function compareToAverages(month) {
  const currentTotals = getExpenseTotalsByCategory(month.transactions || []);
  const previous = state.savedMonths.filter((saved) => saved.id !== month.id);
  if (previous.length < 2) return [];

  const averages = {};
  previous.forEach((saved) => {
    const totals = getExpenseTotalsByCategory(saved.transactions || []);
    Object.entries(totals).forEach(([category, value]) => {
      if (!averages[category]) averages[category] = [];
      averages[category].push(value);
    });
  });

  return Object.entries(currentTotals)
    .map(([category, value]) => {
      const history = averages[category] || [];
      if (!history.length) return null;
      const average = history.reduce((sum, item) => sum + item, 0) / history.length;
      const diff = value - average;
      if (diff < 50 || value < average * 1.25) return null;
      return `${category} was ${formatMoney(diff)} higher than your saved-month average.`;
    })
    .filter(Boolean);
}

// ==== BACKUP ====

function renderBackupStatus() {
  const customCount = Object.keys(getCustomCategories()).length;
  els['backup-content'].innerHTML = `
    <p>Your browser currently has ${state.savedMonths.length} saved month${state.savedMonths.length === 1 ? '' : 's'} and ${customCount} custom rule${customCount === 1 ? '' : 's'}.</p>
    <p>Local browser data can be lost if browser storage is cleared. Exporting a backup is the safest way to move or preserve this history.</p>
  `;
}

async function exportBackup() {
  const backup = {
    app: 'Money Monthly Review',
    version: 1,
    exportedAt: new Date().toISOString(),
    customCategories: getCustomCategories(),
    months: state.savedMonths,
    currentReview: {
      rows: state.currentRows,
      monthLabel: state.monthLabel,
      monthNotes: state.monthNotes,
      monthGoal: state.monthGoal
    }
  };
  downloadJson(`money-monthly-review-backup-${todayStamp()}.json`, backup);
}

async function importBackup(file) {
  try {
    const data = await readJsonFile(file);
    const months = Array.isArray(data.months) ? data.months : [];
    const rules = data.customCategories && typeof data.customCategories === 'object'
      ? data.customCategories
      : {};
    if (!months.length && !Object.keys(rules).length) {
      throw new Error('No saved months or custom rules found.');
    }
    if (!confirm(`Import ${months.length} saved month${months.length === 1 ? '' : 's'} and ${Object.keys(rules).length} custom rule${Object.keys(rules).length === 1 ? '' : 's'} into this browser?`)) {
      return;
    }
    saveCustomCategories({ ...getCustomCategories(), ...rules });
    for (const month of months) {
      if (month && month.id && Array.isArray(month.transactions)) {
        await saveMonthRecord(month);
      }
    }
    state.savedMonths = await loadSavedMonths();
    renderAll();
    showToast('Backup imported.');
  } catch (error) {
    alert(`Could not import backup: ${error.message}`);
  }
}

// ==== SUMMARY HELPERS ====

function computeSummary(rows) {
  return rows.reduce((summary, row) => {
    const amount = Number(row.Amount) || 0;
    summary.transactionCount += 1;
    if (amount > 0) summary.income += amount;
    if (amount < 0) summary.expenses += Math.abs(amount);
    if (row.Category && row.Category !== 'Uncategorized') summary.reviewedCount += 1;
    if (row.Category === 'Uncategorized' && amount < 0) summary.uncategorizedCount += 1;
    summary.net = summary.income - summary.expenses;
    return summary;
  }, {
    income: 0,
    expenses: 0,
    net: 0,
    transactionCount: 0,
    reviewedCount: 0,
    uncategorizedCount: 0
  });
}

function computeCategoryTotals(rows) {
  return rows.reduce((totals, row) => {
    const category = row.Category || 'Uncategorized';
    totals[category] = (totals[category] || 0) + (Number(row.Amount) || 0);
    return totals;
  }, {});
}

function getExpenseTotalsByCategory(rows) {
  return rows.reduce((totals, row) => {
    if ((Number(row.Amount) || 0) >= 0) return totals;
    const category = row.Category || 'Uncategorized';
    totals[category] = (totals[category] || 0) + Math.abs(Number(row.Amount) || 0);
    return totals;
  }, {});
}

function getExpenseCategories(rows) {
  const totals = {};
  rows.forEach((row) => {
    if ((Number(row.Amount) || 0) >= 0) return;
    const category = row.Category || 'Uncategorized';
    if (!totals[category]) totals[category] = { category, total: 0, count: 0, transactions: [] };
    totals[category].total += Math.abs(Number(row.Amount) || 0);
    totals[category].count += 1;
    totals[category].transactions.push(row);
  });

  return Object.values(totals)
    .map((item) => ({
      ...item,
      transactions: item.transactions
        .slice()
        .sort((a, b) => String(a.Date || '').localeCompare(String(b.Date || '')))
    }))
    .sort((a, b) => {
      if (a.category === 'Uncategorized') return 1;
      if (b.category === 'Uncategorized') return -1;
      return b.total - a.total;
    });
}

function getTopExpenseCategories(rows, limit = 8) {
  return getExpenseCategories(rows)
    .slice(0, limit);
}

function getUncategorizedCount(rows) {
  return rows.filter((row) => row.Category === 'Uncategorized' && row.Amount < 0).length;
}

function getRecurringMerchants(months) {
  const map = {};
  months.forEach((month) => {
    const seenThisMonth = new Set();
    (month.transactions || []).forEach((row) => {
      if ((Number(row.Amount) || 0) >= 0) return;
      const merchant = getMerchantKey(row.Description);
      if (!merchant) return;
      if (!map[merchant]) map[merchant] = { name: merchant, total: 0, months: new Set() };
      map[merchant].total += Math.abs(Number(row.Amount) || 0);
      seenThisMonth.add(merchant);
    });
    seenThisMonth.forEach((merchant) => map[merchant].months.add(month.id));
  });

  return Object.values(map)
    .map((item) => ({ name: item.name, total: item.total, monthCount: item.months.size }))
    .filter((item) => item.monthCount >= 2)
    .sort((a, b) => b.monthCount - a.monthCount || b.total - a.total)
    .slice(0, 8);
}

function getMerchantKey(desc) {
  const tokens = extractMerchantCandidates(desc);
  return tokens.slice(0, 2).join(' ');
}

function buildMonthSummaryText(month) {
  if (!month) return 'No month selected.';
  const summary = month.summary || computeSummary(month.transactions || []);
  const categories = getExpenseCategories(month.transactions || [])
    .map((item) => `- ${item.category}: ${formatMoney(item.total)} (${item.count} transaction${item.count === 1 ? '' : 's'})`)
    .join('\n');
  return [
    `${month.label} Money Review`,
    `Income: ${formatMoney(summary.income)}`,
    `Expenses: ${formatMoney(summary.expenses)}`,
    `Net: ${formatMoney(summary.net)}`,
    '',
    'Expense categories:',
    categories || '- No expenses',
    '',
    `Notes: ${month.notes || 'None'}`,
    `Next step: ${month.goal || 'None'}`
  ].join('\n');
}

function derivePeriodKey(rows) {
  const counts = {};
  rows.forEach((row) => {
    const match = /^(\d{4}-\d{2})/.exec(row.Date || '');
    if (match) counts[match[1]] = (counts[match[1]] || 0) + 1;
  });
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || '';
}

function deriveMonthLabel(rows) {
  const periodKey = derivePeriodKey(rows);
  if (!periodKey) return 'Current Month';
  const [year, month] = periodKey.split('-').map(Number);
  const date = new Date(year, month - 1, 1);
  return date.toLocaleString(undefined, { month: 'long', year: 'numeric' });
}

function createDemoMonth(periodKey, label, rows, notes, goal) {
  const transactions = rows.map((row, index) => ({
    id: createTransactionId(row, index),
    Date: row.Date,
    Amount: row.Amount,
    Description: cleanDesc(row.Description),
    Category: categorizeOne(row)
  }));
  return {
    id: periodKey,
    periodKey,
    label,
    savedAt: new Date().toISOString(),
    notes,
    goal,
    transactions,
    summary: computeSummary(transactions),
    categoryTotals: computeCategoryTotals(transactions)
  };
}

function getLatestYear(months) {
  return months
    .map((month) => String(month.periodKey || '').slice(0, 4))
    .filter(Boolean)
    .sort()
    .pop() || String(new Date().getFullYear());
}

// ==== UTILITIES ====

function createTransactionId(row, index) {
  return `${row.Date || 'date'}-${Math.abs(Number(row.Amount) || 0).toFixed(2)}-${normalizeForMatching(row.Description).slice(0, 32)}-${index}`;
}

function textCell(text, className) {
  const cell = document.createElement('td');
  cell.textContent = text == null ? '' : String(text);
  if (className) cell.className = className;
  return cell;
}

function iconHtml(name, className = '') {
  const klass = className ? ` class="${className}"` : '';
  return `<i data-lucide="${name}"${klass} aria-hidden="true"></i>`;
}

function renderIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons({
      attrs: {
        'stroke-width': 2,
        'aria-hidden': 'true'
      }
    });
  }
}

function formatMoney(value) {
  const number = Number(value) || 0;
  return number.toLocaleString(undefined, {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2
  });
}

function formatSignedMoney(value) {
  const number = Number(value) || 0;
  if (number < 0) return `-${formatMoney(Math.abs(number))}`;
  return formatMoney(number);
}

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function slugify(value) {
  return normalizeForMatching(value).toLowerCase().replace(/\s+/g, '-') || `month-${Date.now()}`;
}

function todayStamp() {
  return new Date().toISOString().slice(0, 10);
}

function downloadJson(fileName, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function readJsonFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        resolve(JSON.parse(reader.result));
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copied summary to clipboard.');
  } catch (error) {
    console.warn('Clipboard failed.', error);
    alert(text);
  }
}

function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3200);
}
