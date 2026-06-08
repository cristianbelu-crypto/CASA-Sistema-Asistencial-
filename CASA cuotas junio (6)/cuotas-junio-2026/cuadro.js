/* ============================================================
   CUADRO TARIFARIO CASA — extensiones (refactor 2026)
   - Click-to-copy en valores monetarios
   - Diálogo de impresión con scope
   - Botón impresión rápida por panel
   - Inyecta encabezados visuales en cada panel
   ============================================================ */
(function() {
  'use strict';

  // ---------- Display names lookup ----------
  var PLAN_NAMES = {
    origen:'Origen', origenplus:'Origen+', bas:'CASA BAS', med:'CASA MED',
    plus:'CASA PLUS', coseguro:'Coseguro CASA', integral:'Plan Integral',
    novel:'CASA Novel', joven:'Programa Joven', jubpens:'Plan Jubypens',
    especiales:'Especiales', adicionales:'Adicionales', comparar:'Comparar planes',
    cotizador:'Cotizador',
    'ba-origen':'Origen BA','ba-origenplus':'Origen+ BA','ba-1001':'BAYRES 1001',
    'ba-2001':'BAYRES 2001','ba-3001':'BAYRES 3001','ba-4001':'BAYRES 4001',
    'ba-especiales':'Especiales BA','ba-adicionales':'Adicionales BA',
    'ba-comparar':'Comparar BAYRES','ba-cotizador':'Cotizador BAYRES'
  };
  var MONTH_NAMES = {
    '01':'Enero', '02':'Febrero', '03':'Marzo', '04':'Abril',
    '05':'Mayo',  '06':'Junio'
  };

  // ---------- Inject panel-head (eyebrow + title + quick actions) ----------
  function injectPanelHeads() {
    document.querySelectorAll('.panel').forEach(function(panel) {
      if (panel.querySelector('.panel-head')) return;
      var id = panel.id || '';
      // id format: panel-MM-planid  e.g. panel-06-origen, panel-06-ba-1001
      var m = id.match(/^panel-(\d{2})-(.+)$/);
      if (!m) return;
      var mm = m[1];
      var plan = m[2];
      var planLabel = PLAN_NAMES[plan] || plan;
      var fam = plan.indexOf('ba-') === 0 ? 'BAYRES · CABA' : 'CASA · Nacional';
      var head = document.createElement('div');
      head.className = 'panel-head';
      head.innerHTML =
        '<div class="ph-meta">' +
          '<div class="ph-eyebrow"><span class="dot"></span> Cuadro tarifario · ' + (MONTH_NAMES[mm] || mm) + ' 2026 · ' + fam + '</div>' +
          '<div class="ph-title">' + planLabel + '</div>' +
        '</div>' +
        '<div class="ph-actions">' +
          '<button class="tb-btn" data-action="quick-print" data-target="' + id + '" title="Imprimir solo este panel">' +
            iconSvg('printer') +
            '<span>Imprimir este panel</span>' +
          '</button>' +
        '</div>';
      panel.insertBefore(head, panel.firstChild);
    });
  }

  // (panel-nav removed: caused inconsistency across plans — Origen has sections nested
  //  inside grid-2 and wouldn't show pills, MED would. Keep every panel uniform.)

  // ---------- Click-to-copy ----------
  var copyTimeouts = new WeakMap();
  function setupCopy() {
    document.addEventListener('click', function(e) {
      var t = e.target;
      // Only copy direct value cells, not labels or interactive children
      if (!t) return;
      var copyTarget = null;
      if (t.matches && t.matches('td.valor, .ind-cell, .adic-item .monto, .card-row .monto, .cp-table td:not(.fila-lbl)')) {
        copyTarget = t;
      } else if (t.closest && t.closest('.ind-cell')) {
        copyTarget = t.closest('.ind-cell');
      }
      if (!copyTarget) return;
      // If a button inside, ignore
      if (t.closest('button')) return;
      var text = copyTarget.innerText.trim();
      if (!text || text === '—' || text === '-') return;
      // The cell may have helper text (.ind-age etc) - extract numeric/$ portion if possible
      var match = text.match(/\$[\d.,]+/);
      var toCopy = match ? match[0] : text.split('\n').pop();
      copyToClipboard(toCopy);
      // Visual feedback
      copyTarget.classList.add('copied');
      clearTimeout(copyTimeouts.get(copyTarget));
      var to = setTimeout(function(){ copyTarget.classList.remove('copied'); }, 1100);
      copyTimeouts.set(copyTarget, to);
      // Toast
      showToast(toCopy);
    }, true);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).catch(function(){ fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch(e){}
    document.body.removeChild(ta);
  }

  // ---------- Toast ----------
  var toastEl = null;
  var toastTimer = null;
  function showToast(value) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      document.body.appendChild(toastEl);
    }
    toastEl.innerHTML = iconSvg('check') + 'Copiado: <b>' + value + '</b>';
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toastEl.classList.remove('show'); }, 1700);
  }

  // ---------- Print dialog ----------
  var printDialog = null;
  function buildDialog() {
    if (printDialog) return printDialog;
    var backdrop = document.createElement('div');
    backdrop.className = 'dialog-backdrop';
    backdrop.id = 'print-dialog';
    backdrop.innerHTML =
      '<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="pd-title">' +
        '<div class="dialog-head">' +
          '<div>' +
            '<h2 id="pd-title">Imprimir cuadro tarifario</h2>' +
            '<p>Elegí qué incluir. La salida usa A4 vertical y se imprime con la maqueta de papel optimizada.</p>' +
          '</div>' +
          '<button class="dialog-close" data-close="1">' + iconSvg('x') + '</button>' +
        '</div>' +
        '<div class="dialog-body">' +
          '<div class="dialog-section">' +
            '<div class="dialog-section-lbl">¿Qué imprimo?</div>' +
            '<div class="scope-options">' +
              scopeCard('current', 'file', 'Panel actual', 'Solo lo que estás viendo') +
              scopeCard('family-month', 'layers', 'Familia + mes', 'Todos los planes de la familia y mes activos') +
              scopeCard('all-month', 'calendar', 'Todo el mes', 'CASA + BAYRES del mes activo') +
              scopeCard('copagos', 'clipboard', 'Cuadro de copagos', 'Solo la vista de copagos del mes activo') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="dialog-foot">' +
          '<button class="dialog-btn ghost" data-close="1">Cancelar</button>' +
          '<button class="dialog-btn primary" id="pd-go">' +
            iconSvg('printer') + 'Imprimir' +
          '</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(backdrop);
    printDialog = backdrop;

    // Default selection
    backdrop.querySelector('[data-scope="current"]').classList.add('selected');

    // Click handlers
    backdrop.addEventListener('click', function(e) {
      if (e.target === backdrop || e.target.closest('[data-close]')) {
        closeDialog();
        return;
      }
      var opt = e.target.closest('.scope-option');
      if (opt) {
        backdrop.querySelectorAll('.scope-option').forEach(function(o){ o.classList.remove('selected'); });
        opt.classList.add('selected');
      }
      if (e.target.closest('#pd-go')) {
        var sel = backdrop.querySelector('.scope-option.selected');
        var scope = sel ? sel.dataset.scope : 'current';
        closeDialog();
        runPrint(scope);
      }
    });

    // ESC to close
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && printDialog.classList.contains('open')) {
        closeDialog();
      }
    });

    return printDialog;
  }

  function scopeCard(id, icon, title, sub) {
    return '<label class="scope-option" data-scope="' + id + '">' +
      '<span class="scope-icon">' + iconSvg(icon) + '</span>' +
      '<span class="scope-meta"><b>' + title + '</b><span>' + sub + '</span></span>' +
    '</label>';
  }

  function openDialog() { buildDialog().classList.add('open'); }
  function closeDialog() { if (printDialog) printDialog.classList.remove('open'); }

  // ---------- Print runner ----------
  function runPrint(scope, targetPanelId) {
    // Clear any previous print marks
    clearPrintMarks();
    var view = document.getElementById('view-cuotas').style.display !== 'none' ? 'cuotas' : 'copagos';
    var mm = window.mesActivo || '06';
    var fam = window.familiaActiva || 'casa';

    if (scope === 'panel' && targetPanelId) {
      // Quick print: a single specific panel
      var el = document.getElementById(targetPanelId);
      if (el) {
        markChain(el);
      }
    } else if (scope === 'current') {
      if (view === 'cuotas') {
        var pid = (window.panelActivo || {})[fam];
        var el2 = document.getElementById('panel-' + mm + '-' + pid);
        if (el2) markChain(el2);
      } else {
        var cp = document.getElementById('cpmonth-' + mm);
        if (cp) markChain(cp);
      }
    } else if (scope === 'family-month') {
      // All panels in the active family + month
      document.getElementById('view-cuotas').style.display !== 'none';
      var fg = document.getElementById('group-' + mm + '-' + fam);
      if (fg) {
        markChain(fg);
        fg.querySelectorAll('.panel').forEach(function(p) {
          // skip comparar/cotizador on print (they're interactive)
          if (p.id.indexOf('comparar') === -1 && p.id.indexOf('cotizador') === -1) {
            p.classList.add('print-on');
          }
        });
      }
    } else if (scope === 'all-month') {
      var mg = document.getElementById('month-' + mm);
      if (mg) {
        markChain(mg);
        mg.querySelectorAll('.family-group').forEach(function(fgi){ fgi.classList.add('print-on'); });
        mg.querySelectorAll('.panel').forEach(function(p) {
          if (p.id.indexOf('comparar') === -1 && p.id.indexOf('cotizador') === -1) {
            p.classList.add('print-on');
          }
        });
      }
    } else if (scope === 'copagos') {
      var cp2 = document.getElementById('cpmonth-' + mm);
      if (cp2) markChain(cp2);
    }

    // Trigger native print, then clean up after
    setTimeout(function() {
      window.print();
      setTimeout(clearPrintMarks, 400);
    }, 60);
  }

  function markChain(el) {
    while (el && el !== document.body) {
      if (el.classList) el.classList.add('print-on');
      el = el.parentElement;
    }
  }
  function clearPrintMarks() {
    document.querySelectorAll('.print-on').forEach(function(el){ el.classList.remove('print-on'); });
  }

  // ---------- Quick print button handler ----------
  function setupQuickPrint() {
    document.addEventListener('click', function(e) {
      var btn = e.target.closest('[data-action="quick-print"]');
      if (!btn) return;
      e.preventDefault();
      var tgt = btn.dataset.target;
      if (!tgt) return;
      runPrint('panel', tgt);
    });
  }

  // ---------- Header print button ----------
  function setupHeaderButtons() {
    var btn = document.getElementById('btn-print');
    if (btn) btn.addEventListener('click', openDialog);
  }

  // ---------- Search clear visibility ----------
  function setupSearchClear() {
    var input = document.getElementById('buscador');
    var wrap = input && input.closest('.tb-search');
    if (!input || !wrap) return;
    var update = function() { wrap.classList.toggle('has-value', input.value.length > 0); };
    input.addEventListener('input', update);
    update();
  }

  // ---------- Print footer (date) ----------
  function setupPrintFooter() {
    if (document.querySelector('.print-footer')) return;
    var foot = document.createElement('div');
    foot.className = 'print-footer';
    var d = new Date();
    var dStr = d.toLocaleDateString('es-AR', { day:'2-digit', month:'2-digit', year:'numeric' });
    var hStr = d.toLocaleTimeString('es-AR', { hour:'2-digit', minute:'2-digit' });
    foot.innerHTML =
      '<span><b>CASA Sistema Asistencial</b> · Cuadro tarifario interno · Junio 2026</span>' +
      '<span>Impreso ' + dStr + ' · ' + hStr + '</span>';
    document.body.appendChild(foot);
  }

  // ---------- Inline SVG icons (lucide-style) ----------
  function iconSvg(name) {
    var paths = {
      printer: '<polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect>',
      file:    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline>',
      layers:  '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
      calendar:'<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>',
      clipboard:'<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>',
      search:  '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',
      x:       '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>',
      check:   '<polyline points="20 6 9 17 4 12"></polyline>',
      copy:    '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>',
      eye:     '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>'
    };
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
      (paths[name] || '') + '</svg>';
  }
  window.casaIcon = iconSvg;

  // ---------- Wrap setView to clean state + inject copagos header ----------
  function setupViewSwitch() {
    // REPLACE setView entirely (don't wrap — wrap had a race condition).
    window.setView = function(v) {
      var vc = document.getElementById('view-cuotas');
      var cp = document.getElementById('view-copagos');
      // Hide BOTH first, then show the target. Guarantees no stacking.
      if (vc) vc.style.display = 'none';
      if (cp) cp.style.display = 'none';
      if (v === 'copagos') {
        if (cp) cp.style.display = 'block';
        injectCopagosHeader();
      } else {
        if (vc) vc.style.display = 'block';
      }
      // Toggle the toolbar active state
      document.querySelectorAll('.view-btn').forEach(function(b) {
        b.classList.toggle('active', b.dataset.view === v);
      });
      // Always scroll to top so the user sees the top of the new view
      try { window.scrollTo(0, 0); } catch(e) {}
    };

    // Make sure the initial state on first paint is correct
    var initialView = (document.querySelector('.view-btn.active') || {}).dataset || {};
    var v0 = initialView.view || 'cuotas';
    window.setView(v0);
  }

  function injectCopagosHeader() {
    var cp = document.getElementById('view-copagos');
    if (!cp || cp.querySelector('.cp-banner-row')) return;
    var bar = document.createElement('div');
    bar.className = 'cp-banner-row';
    bar.innerHTML =
      '<div class="cp-banner-inner">' +
        '<div>' +
          '<div class="cp-banner-eyebrow">Documento interno · Vigencia mensual</div>' +
          '<div class="cp-banner-title">Cuadro de copagos</div>' +
        '</div>' +
        '<button class="tb-btn primary" onclick="casaPrintOpen()">' +
          iconSvg('printer') + '<span>Imprimir…</span>' +
        '</button>' +
      '</div>';
    cp.insertBefore(bar, cp.firstChild);
  }

  // ---------- Init ----------
  function init() {
    injectPanelHeads();
    setupCopy();
    setupQuickPrint();
    setupHeaderButtons();
    setupSearchClear();
    setupPrintFooter();
    setupViewSwitch();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose
  window.casaPrintOpen = openDialog;
})();
