import { OfficeScene } from './officeScene.js';

const STATUS_LABELS = {
  idle: 'Standby',
  working: 'Bekerja',
  handoff: 'Serah Terima',
  waiting_approval: 'Butuh Persetujuan',
  done: 'Selesai'
};

// Multi-step interactive workflow simulation matching 7-agent AGENTS.md
const SIMULATION_STEPS = [
  {
    label: 'Simulasi 1/5: Siti menyerahkan 10 target baru ke Dina',
    agents: {
      siti: {
        status: 'handoff',
        handoff_to: 'dina',
        needs_approval: false,
        bubble_text: 'Target kontraktor jalan & lab kampus siap! Menyerahkan daftar ke meja Dina.'
      },
      dina: { status: 'working', handoff_to: null, needs_approval: false, bubble_text: 'Menerima daftar target Siti untuk scraping email resmi & WA PIC.' },
      andi: { status: 'idle', handoff_to: null, needs_approval: false, bubble_text: 'Menyiapkan referensi katalog 425 alat lab WHM.' },
      maya: { status: 'working', handoff_to: null, needs_approval: false, bubble_text: 'Memantau paket tender alat lab sipil di LPSE & e-Katalog.' },
      rian: { status: 'idle', handoff_to: null, needs_approval: false, bubble_text: 'Standby menyiapkan kerangka pesan penawaran B2B.' },
      fajar: { status: 'working', handoff_to: null, needs_approval: false, bubble_text: 'Memeriksa jadwal follow-up H+3 & stok alat kalibrasi.' },
      budi: { status: 'working', handoff_to: null, needs_approval: false, bubble_text: 'Memantau alur kerja 7 spesialis WHM secara real-time.' }
    }
  },
  {
    label: 'Simulasi 2/5: Dina serah terima kontak PIC ke Andi & Maya bekerja paralel',
    agents: {
      siti: { status: 'done', handoff_to: null, needs_approval: false, bubble_text: 'Riset target tuntas 100%.' },
      dina: {
        status: 'handoff',
        handoff_to: 'andi',
        needs_approval: false,
        bubble_text: 'Kontak WA & email PIC terverifikasi! Mengantar data ke meja Andi.'
      },
      andi: { status: 'working', handoff_to: null, needs_approval: false, bubble_text: 'Menyusun paket CTM 2000kN (WHM-0409), Sondir & Marshall.' },
      maya: { status: 'working', handoff_to: null, needs_approval: false, bubble_text: 'Menghitung draf RAB & referensi KAK untuk lab kampus & proyek.' },
      rian: { status: 'working', handoff_to: null, needs_approval: false, bubble_text: 'Menyesuaikan angle pesan untuk tiap segmen prospek.' },
      fajar: { status: 'done', handoff_to: null, needs_approval: false, bubble_text: 'Daftar layanan purna jual & kalibrasi KAN siap dilampirkan.' },
      budi: { status: 'working', handoff_to: null, needs_approval: false, bubble_text: 'Menyiapkan slot pipeline baru di Google Sheet CRM.' }
    }
  },
  {
    label: 'Simulasi 3/5: Andi & Maya mengantar spek teknis + RAB ke Rian (tanpa bertumpuk!)',
    agents: {
      siti: { status: 'done', handoff_to: null, needs_approval: false, bubble_text: 'Riset selesai.' },
      dina: { status: 'done', handoff_to: null, needs_approval: false, bubble_text: 'Semua kontak sudah masuk CRM.' },
      andi: {
        status: 'handoff',
        handoff_to: 'rian',
        needs_approval: false,
        bubble_text: 'Mengantar paket spesifikasi teknis ASTM/AASHTO ke meja Rian.'
      },
      maya: {
        status: 'handoff',
        handoff_to: 'rian',
        needs_approval: false,
        bubble_text: 'Mengantar lampiran draf RAB & KAK pengadaan ke meja Rian.'
      },
      rian: { status: 'working', handoff_to: null, needs_approval: false, bubble_text: 'Menggabungkan spek Andi & RAB Maya ke dalam pesan Email & WA.' },
      fajar: { status: 'working', handoff_to: null, needs_approval: false, bubble_text: 'Menjadwalkan reminder follow-up otomatis H+3 & H+7.' },
      budi: { status: 'working', handoff_to: null, needs_approval: false, bubble_text: 'Memeriksa kelengkapan berkas tim sebelum diajukan ke Bos.' }
    }
  },
  {
    label: 'Simulasi 4/5: Rian & Fajar serah terima paket siap kirim ke meja Budi',
    agents: {
      siti: { status: 'done', handoff_to: null, needs_approval: false, bubble_text: 'Target selesai dipetakan.' },
      dina: { status: 'done', handoff_to: null, needs_approval: false, bubble_text: 'Data kontak bersih.' },
      andi: { status: 'done', handoff_to: null, needs_approval: false, bubble_text: 'Spek teknis WHM siap.' },
      maya: { status: 'done', handoff_to: null, needs_approval: false, bubble_text: 'Dokumen RAB & KAK lengkap.' },
      rian: {
        status: 'handoff',
        handoff_to: 'budi',
        needs_approval: false,
        bubble_text: 'Menyerahkan draf final penawaran Email & WA (0878-2822-2221) ke Budi.'
      },
      fajar: {
        status: 'handoff',
        handoff_to: 'budi',
        needs_approval: false,
        bubble_text: 'Menyerahkan jadwal follow-up & paket bundling kalibrasi ke Budi.'
      },
      budi: { status: 'working', handoff_to: null, needs_approval: false, bubble_text: 'Menerima laporan Rian & Fajar di meja Chief of Staff.' }
    }
  },
  {
    label: 'Simulasi 5/5: Budi meminta persetujuan Bos (!)',
    agents: {
      siti: { status: 'done', handoff_to: null, needs_approval: false, bubble_text: 'Riset selesai.' },
      dina: { status: 'done', handoff_to: null, needs_approval: false, bubble_text: 'Kontak PIC siap.' },
      andi: { status: 'done', handoff_to: null, needs_approval: false, bubble_text: 'Spek WHM terverifikasi.' },
      maya: { status: 'done', handoff_to: null, needs_approval: false, bubble_text: 'RAB siap lampir.' },
      rian: { status: 'done', handoff_to: null, needs_approval: false, bubble_text: 'Pesan siap dikirim.' },
      fajar: { status: 'done', handoff_to: null, needs_approval: false, bubble_text: 'Jadwal follow-up H+3 aktif.' },
      budi: {
        status: 'waiting_approval',
        handoff_to: null,
        needs_approval: true,
        approval_prompt:
          'Seluruh 7 spesialis telah menyelesaikan tugasnya (Riset, Kontak PIC, Spek WHM, RAB Kampus, Outbound & Jadwal Follow-up). Apakah Bos menyetujui pengiriman penawaran hari ini?',
        bubble_text: 'Kompilasi 7 spesialis lengkap! Klik lencana (!) untuk keputusan Bos.'
      }
    }
  }
];

let currentData = null;
let isSimulating = false;
let simStepIdx = 0;
let simTimer = null;
let pollTimer = null;
let activeApprovalAgentId = null;
let virtualOfficeOn = true;

try {
  const savedMode = localStorage.getItem('whm_virtual_office_on');
  if (savedMode === '0') virtualOfficeOn = false;
} catch {
  // Ignore storage restrictions
}

const BAGAN_ACCENTS = {
  budi: '#d6e4f7',
  siti: '#e1d7f5',
  dina: '#fae0c8',
  andi: '#cde8f6',
  maya: '#f6d8e4',
  rian: '#f9eac0',
  fajar: '#d2ebd0'
};

// DOM refs
const viewportRoot = document.getElementById('viewport-root');
const hudBottom = document.getElementById('hud-bottom');
const baganView = document.getElementById('bagan-view');
const baganChart = document.getElementById('bagan-chart');
const baganSubInfo = document.getElementById('bagan-sub-info');
const btnBaganRefresh = document.getElementById('btn-bagan-refresh');
const btnVoToggle = document.getElementById('btn-vo-toggle');
const voToggleState = document.getElementById('vo-toggle-state');

const canvas = document.getElementById('office-canvas');
const overlayRoot = document.getElementById('agent-overlays');
const batchLabel = document.getElementById('batch-label');
const syncIndicator = document.getElementById('sync-indicator');
const syncText = document.getElementById('sync-text');
const pipelinePill = document.getElementById('pipeline-pill');
const pipelineCount = document.getElementById('pipeline-count');
const pipelineValue = document.getElementById('pipeline-value');

const btnMissionBoard = document.getElementById('btn-mission-board');
const missionBadge = document.getElementById('mission-badge');
const missionDrawer = document.getElementById('mission-drawer');
const drawerBackdrop = document.getElementById('drawer-backdrop');
const btnCloseDrawer = document.getElementById('btn-close-drawer');
const drawerUpdatedAt = document.getElementById('drawer-updated-at');
const crmSheetLink = document.getElementById('crm-sheet-link');
const missionsList = document.getElementById('missions-list');
const agentsSummaryList = document.getElementById('agents-summary-list');
const activityLogList = document.getElementById('activity-log-list');

const btnSimulate = document.getElementById('btn-simulate');
const btnSimulateLabel = document.getElementById('btn-simulate-label');
const btnResetCamera = document.getElementById('btn-reset-camera');
const btnToggleBubbles = document.getElementById('btn-toggle-bubbles');

const approvalDialog = document.getElementById('approval-dialog');
const approvalDialogTitle = document.getElementById('approval-dialog-title');
const approvalAgentRole = document.getElementById('approval-agent-role');
const approvalPromptBox = document.getElementById('approval-prompt-box');
const approvalNote = document.getElementById('approval-note');
const btnDialogClose = document.getElementById('btn-dialog-close');
const toastEl = document.getElementById('toast');

// Map of agent overlay DOM elements
const agentDomMap = new Map();

const scene = new OfficeScene(canvas, (projectedAgents) => {
  const items = [];
  for (const item of projectedAgents) {
    const el = agentDomMap.get(item.id);
    if (!el) continue;
    if (!item.visible) {
      el.style.opacity = '0';
      continue;
    }
    el.style.opacity = '1';
    items.push({
      el,
      x: item.x,
      y: item.y,
      w: el.offsetWidth || 160,
      h: el.offsetHeight || 48
    });
  }

  const padX = 8;
  const padY = 6;
  for (let iter = 0; iter < 4; iter++) {
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i];
        const b = items[j];
        const minDx = (a.w + b.w) * 0.5 + padX;
        const minDy = (a.h + b.h) * 0.5 + padY;
        const dx = b.x - a.x;
        const dy = (b.y - b.h * 0.5) - (a.y - a.h * 0.5);
        const ovX = minDx - Math.abs(dx);
        const ovY = minDy - Math.abs(dy);
        if (ovX > 0 && ovY > 0) {
          if (ovY <= ovX) {
            const push = ovY * 0.52;
            const dir = dy >= 0 ? 1 : -1;
            a.y -= dir * push;
            b.y += dir * push;
          } else {
            const push = ovX * 0.52;
            const dir = dx >= 0 ? 1 : -1;
            a.x -= dir * push;
            b.x += dir * push;
          }
        }
      }
    }
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  for (const it of items) {
    const halfW = it.w * 0.5 + 8;
    const cx = Math.max(halfW, Math.min(vw - halfW, it.x));
    const cy = Math.max(it.h + 88, Math.min(vh - 76, it.y));
    it.el.style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px) translate(-50%, -100%)`;
  }
});

// Progressive enhancement fallback for <dialog closedby="any"> (Safari)
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  approvalDialog.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutside(e, approvalDialog);
  });
  approvalDialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutside(e, approvalDialog)) {
      approvalDialog.close();
    }
  });
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    toastEl.hidden = true;
  }, 3200);
}

function formatRupiahShort(num) {
  if (!num) return 'Rp 0';
  if (num >= 1_000_000_000) {
    return `Rp ${(num / 1_000_000_000).toFixed(2).replace('.', ',')} M`;
  }
  if (num >= 1_000_000) {
    return `Rp ${(num / 1_000_000).toFixed(1).replace('.', ',')} jt`;
  }
  return `Rp ${num.toLocaleString('id-ID')}`;
}

function ensureAgentOverlay(agent) {
  if (agentDomMap.has(agent.id)) return agentDomMap.get(agent.id);

  const wrapper = document.createElement('div');
  wrapper.className = 'agent-tag';
  wrapper.dataset.agentId = agent.id;

  const badge = document.createElement('button');
  badge.type = 'button';
  badge.className = 'approval-badge';
  badge.textContent = '!';
  badge.title = 'Klik untuk memberi keputusan Bos';
  badge.setAttribute('aria-label', `Butuh persetujuan Bos untuk ${agent.name}`);
  badge.hidden = true;
  badge.addEventListener('click', (e) => {
    e.stopPropagation();
    openApprovalModal(agent.id);
  });

  const bubble = document.createElement('div');
  bubble.className = 'speech-bubble';
  bubble.addEventListener('click', () => {
    scene.focusAgent(agent.id);
  });

  const pill = document.createElement('div');
  pill.className = 'name-pill';
  pill.addEventListener('click', () => {
    scene.focusAgent(agent.id);
  });

  const dot = document.createElement('span');
  dot.className = 'status-dot';

  const nameSpan = document.createElement('span');
  nameSpan.className = 'name-text';

  const roleSpan = document.createElement('span');
  roleSpan.className = 'role-text';

  pill.append(dot, nameSpan, roleSpan);
  wrapper.append(badge, bubble, pill);
  overlayRoot.appendChild(wrapper);

  agentDomMap.set(agent.id, wrapper);
  return wrapper;
}

function renderState(data) {
  currentData = data;
  scene.updateFromLaporan(data);

  batchLabel.textContent = data.batch_active || 'Operasional B2B PT. Wira Hutama Multindo';

  if (data.crm_summary) {
    pipelinePill.hidden = false;
    pipelineCount.textContent = String(data.crm_summary.total_leads ?? 0);
    pipelineValue.textContent = formatRupiahShort(data.crm_summary.total_pipeline_rp ?? 0);
    if (data.crm_summary.sheet_url) {
      crmSheetLink.href = data.crm_summary.sheet_url;
      crmSheetLink.hidden = false;
    }
  }

  let approvalCount = 0;

  for (const agent of data.agents || []) {
    const el = ensureAgentOverlay(agent);
    const badge = el.querySelector('.approval-badge');
    const bubble = el.querySelector('.speech-bubble');
    const dot = el.querySelector('.status-dot');
    const nameSpan = el.querySelector('.name-text');
    const roleSpan = el.querySelector('.role-text');

    dot.dataset.status = agent.status || 'idle';
    nameSpan.textContent = agent.name;
    roleSpan.textContent = `• ${agent.role}`;
    bubble.textContent = agent.bubble_text || '';
    bubble.hidden = !agent.bubble_text;

    const needsApp = Boolean(agent.needs_approval);
    badge.hidden = !needsApp;
    if (needsApp) approvalCount++;
  }

  missionBadge.hidden = approvalCount === 0;
  missionBadge.textContent = String(approvalCount);

  renderMissionBoard(data);
  renderBaganView(data);
}

function buildBaganNodeHtml(agent, stepLabel, missions, isExec = false) {
  if (!agent) return '';
  const m = (missions || []).find((x) => x.pic && x.pic.toLowerCase() === agent.name.toLowerCase());
  const pct = m ? Math.min(100, Math.max(0, Number(m.progress) || 0)) : agent.status === 'done' ? 100 : 60;
  const accent = BAGAN_ACCENTS[agent.id] || '#e2e8f0';
  const handoffText =
    agent.status === 'handoff' && agent.handoff_to
      ? `<span class="bagan-handoff-pill">Serah terima → ${escapeHtml(agent.handoff_to.toUpperCase())}</span>`
      : '';
  const approveBtn = agent.needs_approval
    ? `<button type="button" class="bagan-approve-btn" data-approve-agent="${escapeHtml(agent.id)}">! Beri Keputusan Bos</button>`
    : '';

  return `
    <article class="bagan-node ${isExec ? 'is-exec' : ''} ${agent.needs_approval ? 'needs-approval' : ''}">
      <div class="bagan-node-top">
        <div class="bagan-node-id">
          <span class="bagan-step-badge" style="background:${accent}">${escapeHtml(stepLabel)}</span>
          <div>
            <div class="bagan-node-name">${escapeHtml(agent.name)}</div>
            <div class="bagan-node-role">${escapeHtml(agent.role)}</div>
          </div>
        </div>
        <span class="status-chip" data-status="${escapeHtml(agent.status)}">${escapeHtml(STATUS_LABELS[agent.status] || agent.status)}</span>
      </div>
      <p class="bagan-node-bubble">${escapeHtml(agent.bubble_text || 'Standby menunggu instruksi.')}</p>
      <div class="progress-row">
        <div class="progress-track">
          <div class="progress-fill" data-status="${escapeHtml(agent.status)}" style="width:${pct}%"></div>
        </div>
        <span class="progress-pct">${pct}%</span>
      </div>
      ${
        handoffText || approveBtn
          ? `<div class="bagan-node-foot">${handoffText}${approveBtn}</div>`
          : ''
      }
    </article>
  `;
}

function renderBaganView(data) {
  if (!baganChart || !data) return;
  const byId = new Map((data.agents || []).map((a) => [a.id, a]));
  const missions = data.missions || [];

  if (baganSubInfo) {
    const leads = data.crm_summary?.total_leads ?? 0;
    const val = formatRupiahShort(data.crm_summary?.total_pipeline_rp ?? 0);
    baganSubInfo.textContent = `Render 3D & auto-polling dijeda (hemat token & daya) • ${data.batch_active || 'Operasional WHM'}${leads ? ` • ${leads} Leads (${val})` : ''}`;
  }

  baganChart.innerHTML = `
    <div class="bagan-tier">
      <span class="bagan-tier-label">Komando &amp; Persetujuan</span>
      <div class="bagan-command-row">
        <div class="bagan-boss-card">
          <span class="bagan-boss-kicker">Pengambil Keputusan</span>
          <h3>Direktur / Bos</h3>
          <p>PT. Wira Hutama Multindo • General Trading. Memberi arahan strategi, persetujuan harga &amp; lampu hijau kirim penawaran.</p>
        </div>
        <div class="bagan-bi-arrow" aria-hidden="true">⇄</div>
        ${buildBaganNodeHtml(byId.get('budi'), 'CoS', missions, true)}
      </div>
    </div>

    <div class="bagan-connector" aria-hidden="true">
      <span class="bagan-connector-line"></span>
      <span class="bagan-connector-tag">Tahap 1 • Riset Pasar &amp; Pengumpulan Kontak PIC</span>
      <span class="bagan-connector-arrow">▼</span>
    </div>

    <div class="bagan-tier">
      <div class="bagan-grid-seq">
        ${buildBaganNodeHtml(byId.get('siti'), '1', missions)}
        <div class="bagan-h-arrow" aria-hidden="true">→</div>
        ${buildBaganNodeHtml(byId.get('dina'), '2', missions)}
      </div>
    </div>

    <div class="bagan-connector" aria-hidden="true">
      <span class="bagan-connector-line"></span>
      <span class="bagan-connector-tag">Tahap 2 • Paralel Spesifikasi Teknis &amp; Tender/RAB</span>
      <span class="bagan-connector-arrow">▼</span>
    </div>

    <div class="bagan-tier">
      <div class="bagan-grid-2">
        ${buildBaganNodeHtml(byId.get('andi'), '3A', missions)}
        ${buildBaganNodeHtml(byId.get('maya'), '3B', missions)}
      </div>
    </div>

    <div class="bagan-connector" aria-hidden="true">
      <span class="bagan-connector-line"></span>
      <span class="bagan-connector-tag">Tahap 3 • Penawaran Personal &amp; Pengawalan Follow-up</span>
      <span class="bagan-connector-arrow">▼</span>
    </div>

    <div class="bagan-tier">
      <div class="bagan-grid-seq">
        ${buildBaganNodeHtml(byId.get('rian'), '4', missions)}
        <div class="bagan-h-arrow" aria-hidden="true">→</div>
        ${buildBaganNodeHtml(byId.get('fajar'), '5', missions)}
      </div>
    </div>

    <div class="bagan-return-bar">
      ↺ Laporan hasil &amp; CRM terpusat dikompilasi kembali oleh <strong>Budi (Chief of Staff)</strong> untuk persetujuan <strong>Bos</strong>
    </div>
  `;

  baganChart.querySelectorAll('[data-approve-agent]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openApprovalModal(btn.dataset.approveAgent);
    });
  });
}

function renderMissionBoard(data) {
  if (data.updated_at) {
    const dt = new Date(data.updated_at);
    const formatted = Number.isNaN(dt.getTime())
      ? data.updated_at
      : dt.toLocaleString('id-ID', {
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        });
    drawerUpdatedAt.textContent = `Pembaruan terakhir: ${formatted}`;
  }

  // Missions
  missionsList.innerHTML = '';
  for (const m of data.missions || []) {
    const card = document.createElement('div');
    card.className = 'mission-item';
    card.innerHTML = `
      <div class="mission-top">
        <p class="mission-title">${escapeHtml(m.judul)}</p>
        <span class="mission-pic">${escapeHtml(m.pic)}</span>
      </div>
      <div class="progress-row">
        <div class="progress-track">
          <div class="progress-fill" data-status="${escapeHtml(m.status)}" style="width: ${Math.min(100, Math.max(0, Number(m.progress) || 0))}%"></div>
        </div>
        <span class="progress-pct">${Math.min(100, Math.max(0, Number(m.progress) || 0))}%</span>
      </div>
    `;
    missionsList.appendChild(card);
  }

  // Agent status list
  agentsSummaryList.innerHTML = '';
  for (const a of data.agents || []) {
    const row = document.createElement('div');
    row.className = 'agent-row';
    row.innerHTML = `
      <div class="agent-row-left">
        <span class="status-dot" data-status="${escapeHtml(a.status)}"></span>
        <div>
          <div class="agent-row-name">${escapeHtml(a.name)}</div>
          <div class="agent-row-role">${escapeHtml(a.role)}</div>
        </div>
      </div>
      <span class="status-chip" data-status="${escapeHtml(a.status)}">${escapeHtml(STATUS_LABELS[a.status] || a.status)}</span>
    `;
    row.style.cursor = 'pointer';
    row.addEventListener('click', () => {
      closeDrawer();
      if (virtualOfficeOn) scene.focusAgent(a.id);
      if (a.needs_approval) openApprovalModal(a.id);
    });
    agentsSummaryList.appendChild(row);
  }

  // Activity Log
  activityLogList.innerHTML = '';
  for (const log of data.activity_log || []) {
    const li = document.createElement('li');
    li.className = 'log-entry';
    li.innerHTML = `
      <div class="log-meta">
        <span>${escapeHtml(log.agent)}</span>
        <span>•</span>
        <span>${escapeHtml(log.action)}</span>
        <span class="log-time">(${escapeHtml(log.time)})</span>
      </div>
      <p class="log-detail">${escapeHtml(log.detail)}</p>
    `;
    activityLogList.appendChild(li);
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// Drawer open/close
function openDrawer() {
  missionDrawer.hidden = false;
  drawerBackdrop.hidden = false;
  btnMissionBoard.setAttribute('aria-expanded', 'true');
  btnCloseDrawer.focus();
}

function closeDrawer() {
  missionDrawer.hidden = true;
  drawerBackdrop.hidden = true;
  btnMissionBoard.setAttribute('aria-expanded', 'false');
}

btnMissionBoard.addEventListener('click', () => {
  if (missionDrawer.hidden) openDrawer();
  else closeDrawer();
});
btnCloseDrawer.addEventListener('click', closeDrawer);
drawerBackdrop.addEventListener('click', closeDrawer);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !missionDrawer.hidden) closeDrawer();
});

// Approval Modal
function openApprovalModal(agentId) {
  if (!currentData) return;
  const agent = (currentData.agents || []).find((a) => a.id === agentId);
  if (!agent) return;

  activeApprovalAgentId = agentId;
  approvalDialogTitle.textContent = `Keputusan Bos untuk ${agent.name}`;
  approvalAgentRole.textContent = `${agent.role} • PT. Wira Hutama Multindo`;
  approvalPromptBox.textContent =
    agent.approval_prompt || agent.bubble_text || 'Agen menunggu arahan dari Bos.';
  approvalNote.value = '';
  approvalDialog.showModal();
}

btnDialogClose.addEventListener('click', () => {
  approvalDialog.close('');
});

approvalDialog.addEventListener('close', async () => {
  const decision = approvalDialog.returnValue;
  approvalDialog.returnValue = ''; // Reset per Modern Web Guidance
  if (!decision || !activeApprovalAgentId) return;

  const agentId = activeApprovalAgentId;
  const note = approvalNote.value.trim();
  activeApprovalAgentId = null;

  // Apply optimistically to local state immediately
  if (currentData) {
    const agent = currentData.agents.find((a) => a.id === agentId);
    if (agent) {
      agent.needs_approval = false;
      agent.approval_prompt = '';
      agent.status = decision === 'approve' ? 'done' : 'working';
      agent.bubble_text =
        decision === 'approve'
          ? note
            ? `Disetujui Bos: "${note}". Lanjut eksekusi!`
            : 'Disetujui Bos! Tim langsung mengeksekusi penawaran Batch 2.'
          : note
            ? `Revisi dari Bos: "${note}". Sedang menyesuaikan...`
            : 'Menerima permintaan revisi dari Bos. Sedang diperbarui.';

      const nowStr =
        new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false }) +
        ' WIB';
      currentData.activity_log = currentData.activity_log || [];
      currentData.activity_log.unshift({
        time: nowStr,
        agent: 'Bos',
        action: decision === 'approve' ? `Setujui (${agent.name})` : `Revisi (${agent.name})`,
        detail:
          note ||
          (decision === 'approve'
            ? `Menyetujui usulan ${agent.name}.`
            : `Meminta revisi kepada ${agent.name}.`)
      });
      renderState(currentData);
    }
  }

  // Persist back to public/laporan.json via Vite dev middleware if not simulating
  if (!isSimulating) {
    try {
      const resp = await fetch('/api/approval', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agentId, decision, note })
      });
      if (resp.ok) {
        const payload = await resp.json();
        if (payload.data) renderState(payload.data);
      }
    } catch {
      // Static build fallback: local UI state is already updated
    }
  }

  showToast(
    decision === 'approve'
      ? 'Keputusan disetujui & status agen diperbarui.'
      : 'Permintaan revisi dikirim ke agen.'
  );
});

// Controls
btnResetCamera.addEventListener('click', () => {
  scene.resetCamera();
});

btnToggleBubbles.addEventListener('click', () => {
  const hidden = overlayRoot.classList.toggle('bubbles-hidden');
  btnToggleBubbles.setAttribute('aria-pressed', String(!hidden));
});

// Workflow Simulation Toggle
function applySimulationStep(idx) {
  if (!currentData) return;
  const step = SIMULATION_STEPS[idx];
  const cloned = structuredClone(currentData);
  cloned.batch_active = step.label;
  for (const agent of cloned.agents) {
    const patch = step.agents[agent.id];
    if (patch) Object.assign(agent, patch);
  }
  renderState(cloned);
  showToast(step.label);
}

function stopSimulation() {
  isSimulating = false;
  clearInterval(simTimer);
  simTimer = null;
  btnSimulate.classList.remove('active');
  btnSimulateLabel.textContent = 'Simulasi Alur';
  syncIndicator.classList.remove('simulating');
  syncText.textContent = 'Live • 3 dtk';
  fetchLaporan();
}

btnSimulate.addEventListener('click', () => {
  if (isSimulating) {
    stopSimulation();
    showToast('Kembali ke mode Live Polling laporan.json');
    return;
  }

  isSimulating = true;
  simStepIdx = 0;
  btnSimulate.classList.add('active');
  btnSimulateLabel.textContent = 'Stop Simulasi';
  syncIndicator.classList.add('simulating');
  syncText.textContent = 'Mode Simulasi';

  applySimulationStep(simStepIdx);
  simTimer = setInterval(() => {
    simStepIdx = (simStepIdx + 1) % SIMULATION_STEPS.length;
    applySimulationStep(simStepIdx);
  }, 5200);
});

// Live auto-polling laporan.json every 3 seconds (active only when Virtual Office is ON)
async function fetchLaporan(manual = false) {
  if (isSimulating && !manual) return;
  try {
    const res = await fetch(`/laporan.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    renderState(data);
    if (virtualOfficeOn) {
      syncText.textContent = 'Live • 3 dtk';
    } else {
      syncText.textContent = 'Mode Bagan • Hemat Token';
      if (manual) showToast('Data bagan berhasil disegarkan');
    }
  } catch (err) {
    syncText.textContent = 'Offline / Retry...';
    console.warn('Gagal memuat laporan.json:', err);
  }
}

function startPolling() {
  if (pollTimer) clearInterval(pollTimer);
  pollTimer = setInterval(() => {
    if (virtualOfficeOn) fetchLaporan(false);
  }, 3000);
}

function stopPolling() {
  if (pollTimer) {
    clearInterval(pollTimer);
    pollTimer = null;
  }
}

function setVirtualOfficeMode(enabled, notify = true) {
  virtualOfficeOn = Boolean(enabled);
  try {
    localStorage.setItem('whm_virtual_office_on', virtualOfficeOn ? '1' : '0');
  } catch {
    // Ignore storage errors
  }

  if (!virtualOfficeOn && isSimulating) {
    isSimulating = false;
    clearInterval(simTimer);
    simTimer = null;
    btnSimulate.classList.remove('active');
    btnSimulateLabel.textContent = 'Simulasi Alur';
    syncIndicator.classList.remove('simulating');
  }

  btnVoToggle.setAttribute('aria-checked', String(virtualOfficeOn));
  btnVoToggle.classList.toggle('is-on', virtualOfficeOn);
  btnVoToggle.classList.toggle('is-off', !virtualOfficeOn);
  voToggleState.textContent = virtualOfficeOn ? 'ON • 3D' : 'OFF • Bagan';

  viewportRoot.hidden = !virtualOfficeOn;
  hudBottom.hidden = !virtualOfficeOn;
  baganView.hidden = virtualOfficeOn;

  scene.setPaused(!virtualOfficeOn);

  syncIndicator.classList.toggle('eco-mode', !virtualOfficeOn);
  if (virtualOfficeOn) {
    syncText.textContent = isSimulating ? 'Mode Simulasi' : 'Live • 3 dtk';
    startPolling();
    fetchLaporan(false);
    if (notify) showToast('Virtual Office 3D diaktifkan');
  } else {
    stopPolling();
    syncText.textContent = 'Mode Bagan • Hemat Token';
    if (currentData) renderBaganView(currentData);
    if (notify) showToast('Virtual Office OFF — beralih ke Mode Bagan (hemat token & daya)');
  }
}

btnVoToggle.addEventListener('click', () => {
  setVirtualOfficeMode(!virtualOfficeOn, true);
});

btnBaganRefresh.addEventListener('click', () => {
  fetchLaporan(true);
});

fetchLaporan(true);
setVirtualOfficeMode(virtualOfficeOn, false);
