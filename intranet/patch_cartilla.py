import sys
sys.stdout.reconfigure(encoding='utf-8')

path = 'c:/Users/Administrador/Documents/CBELUCHI/Mis documentos/Trabajos con Claude/intranet/index.html'
with open(path, encoding='utf-8', errors='replace') as f:
    html = f.read()

# ---- 1. CSS cartilla ----
cart_css = """
    /* ══════════════════════════════════════
       CARTILLA DE PRESTADORES
    ══════════════════════════════════════ */
    .cart-sec { margin-bottom: 32px; }
    .cart-controls { background: white; border: 1px solid var(--gris-borde); border-radius: var(--radio); padding: 16px 18px; margin-bottom: 14px; box-shadow: var(--s1); }
    .cart-btns { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
    .cart-btn-load { padding: 7px 14px; border-radius: 7px; border: 1.5px solid var(--azul-medio); background: var(--azul-claro); color: var(--azul-medio); font-size: 12px; font-weight: 700; cursor: pointer; transition: background .15s; display:inline-flex; align-items:center; }
    .cart-btn-load:hover { background: var(--azul-medio); color: white; }
    .cart-filters { display: flex; gap: 8px; flex-wrap: wrap; }
    .cart-filter { flex: 1; min-width: 160px; border: 1.5px solid var(--gris-borde); border-radius: 7px; padding: 6px 10px; font-size: 12px; font-family: var(--font); outline: none; }
    .cart-filter:focus { border-color: var(--azul-medio); }
    .cart-status { font-size: 11px; color: var(--gris-texto); margin-top: 8px; min-height: 16px; }
    .cart-table-wrap { overflow-x: auto; background: white; border-radius: var(--radio); border: 1px solid var(--gris-borde); box-shadow: var(--s1); }
    #cartillaTable { width: 100%; border-collapse: collapse; font-size: 12px; }
    #cartillaTable th { background: var(--azul); color: white; padding: 9px 10px; text-align: left; font-size: 11px; white-space: nowrap; }
    #cartillaTable td { padding: 7px 10px; border-bottom: 1px solid var(--gris-borde); vertical-align: top; }
    #cartillaTable tr:last-child td { border-bottom: none; }
    #cartillaTable tr:hover td { background: var(--azul-claro); }
    .cart-pages { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 12px; justify-content: center; }
    .cart-page-btn { padding: 4px 10px; border-radius: 5px; border: 1px solid var(--gris-borde); background: white; font-size: 11px; cursor: pointer; font-family: var(--font); }
    .cart-page-btn.on { background: var(--azul-medio); color: white; border-color: var(--azul-medio); }
    .cart-empty { padding: 24px; text-align: center; color: var(--gris-texto); font-size: 13px; }
    .cart-web-link { color: var(--azul-medio); }
"""
html = html.replace('</head>', cart_css + '</head>', 1)

# ---- 2. Nav link ----
html = html.replace(
    '<a href="#directorio">Directorio</a>',
    '<a href="#directorio">Directorio</a>\n    <a href="#cartilla">Cartilla</a>',
    1
)

# ---- 3. Sección HTML cartilla ----
cart_html = """
<!-- ══════════ CARTILLA DE PRESTADORES ══════════ -->
<div id="cartilla" style="max-width:1240px;margin:0 auto;padding:0 24px 32px;">
  <div style="padding:28px 0 16px;">
    <h2 style="font-size:18px;font-weight:800;color:var(--azul);margin-bottom:4px;">Cartilla de Prestadores</h2>
    <p style="font-size:12px;color:var(--gris-texto);">Carg&aacute; el archivo Excel para buscar prestadores.</p>
  </div>
  <div class="cart-sec">
    <div class="cart-controls">
      <div class="cart-btns">
        <label class="cart-btn-load">
          &#128194; Cargar FEMEBA
          <input type="file" accept=".xlsx,.xls" style="display:none" onchange="cargarCartilla(this,'FEMEBA')">
        </label>
        <label class="cart-btn-load">
          &#128194; Cargar Archivo 50
          <input type="file" accept=".xlsx,.xls" style="display:none" onchange="cargarCartilla(this,'Archivo 50')">
        </label>
        <button class="cart-btn-load" onclick="limpiarCartilla()" style="border-color:var(--rojo);color:var(--rojo);background:var(--rojo-claro);">&#x2715; Limpiar</button>
      </div>
      <div class="cart-filters">
        <input class="cart-filter" id="cartNombre" placeholder="Apellido o Nombre" oninput="filtrarCartilla()">
        <input class="cart-filter" id="cartEsp" placeholder="Especialidad" oninput="filtrarCartilla()">
        <input class="cart-filter" id="cartLoc" placeholder="Localidad / CP" oninput="filtrarCartilla()">
      </div>
      <div class="cart-status" id="cartStatus">Carg&aacute; un archivo Excel para comenzar.</div>
    </div>
    <div class="cart-table-wrap">
      <table id="cartillaTable">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Especialidad</th>
            <th>Direcci&oacute;n</th>
            <th>CP / Localidad</th>
            <th>Tel&eacute;fono</th>
            <th>Web</th>
          </tr>
        </thead>
        <tbody id="cartillaBody">
          <tr><td colspan="6" class="cart-empty">Carg&aacute; un archivo Excel para ver los prestadores.</td></tr>
        </tbody>
      </table>
    </div>
    <div class="cart-pages" id="cartPages"></div>
  </div>
</div>

"""
html = html.replace(
    '<!-- ══════════════════════════════════════════════════════\n     JAVASCRIPT',
    cart_html + '<!-- ══════════════════════════════════════════════════════\n     JAVASCRIPT',
    1
)

# ---- 4. JS cartilla ----
cart_js = """
  /* ──────────────────────────────────────────
     CARTILLA — SheetJS loader + filtro + paginación
  ────────────────────────────────────────── */
  var cartData   = [];
  var cartFiltro = [];
  var cartPagina = 0;
  var CART_POR_PAGINA = 50;

  window.cargarCartilla = function(input, fuente) {
    var file = input.files[0];
    if (!file) return;
    var status = document.getElementById('cartStatus');
    status.textContent = 'Leyendo archivo…';
    if (typeof XLSX === 'undefined') {
      var s = document.createElement('script');
      s.src = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js';
      s.onload = function() { leerExcel(file, fuente); };
      s.onerror = function() { status.textContent = 'Error: no se pudo cargar SheetJS. Verificá la conexión a internet.'; };
      document.head.appendChild(s);
    } else {
      leerExcel(file, fuente);
    }
  };

  function leerExcel(file, fuente) {
    var reader = new FileReader();
    reader.onload = function(e) {
      try {
        var wb   = XLSX.read(e.target.result, { type: 'binary' });
        var ws   = wb.Sheets[wb.SheetNames[0]];
        var json = XLSX.utils.sheet_to_json(ws, { defval: '' });
        cartData   = json;
        cartFiltro = json;
        cartPagina = 0;
        document.getElementById('cartNombre').value = '';
        document.getElementById('cartEsp').value    = '';
        document.getElementById('cartLoc').value    = '';
        document.getElementById('cartStatus').textContent = fuente + ': ' + json.length + ' prestadores cargados.';
        renderCartilla();
      } catch(err) {
        document.getElementById('cartStatus').textContent = 'Error al leer el archivo: ' + err.message;
      }
    };
    reader.readAsBinaryString(file);
  }

  function normC(s) {
    return String(s).normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase();
  }

  window.filtrarCartilla = function() {
    var qNom = normC(document.getElementById('cartNombre').value);
    var qEsp = normC(document.getElementById('cartEsp').value);
    var qLoc = normC(document.getElementById('cartLoc').value);
    cartFiltro = cartData.filter(function(r) {
      var nombre = normC((r['Apellido y Nombres'] || '') + ' ' + (r['Nombres'] || '') + ' ' + (r['Titulo'] || ''));
      var esp    = normC(r['Codigo Especialidad'] || '');
      var loc    = normC((r['Cod.Local'] || '') + ' ' + (r['LOCALIDAD CONSULTORIO'] || '') + ' ' + (r['Ã³digo Localidad'] || ''));
      return (!qNom || nombre.includes(qNom))
          && (!qEsp || esp.includes(qEsp))
          && (!qLoc || loc.includes(qLoc));
    });
    cartPagina = 0;
    renderCartilla();
  };

  window.limpiarCartilla = function() {
    cartData = []; cartFiltro = []; cartPagina = 0;
    document.getElementById('cartNombre').value = '';
    document.getElementById('cartEsp').value    = '';
    document.getElementById('cartLoc').value    = '';
    document.getElementById('cartStatus').textContent = 'Cargá un archivo Excel para comenzar.';
    document.getElementById('cartillaBody').innerHTML  = '<tr><td colspan="6" class="cart-empty">Cargá un archivo Excel para ver los prestadores.</td></tr>';
    document.getElementById('cartPages').innerHTML     = '';
  };

  function renderCartilla() {
    var body   = document.getElementById('cartillaBody');
    var pages  = document.getElementById('cartPages');
    var status = document.getElementById('cartStatus');
    var total  = cartFiltro.length;
    var nPags  = Math.ceil(total / CART_POR_PAGINA);

    if (total === 0) {
      body.innerHTML  = '<tr><td colspan="6" class="cart-empty">Sin resultados.</td></tr>';
      pages.innerHTML = '';
      if (cartData.length > 0) status.textContent = '0 resultados (de ' + cartData.length + ' cargados).';
      return;
    }

    var inicio = cartPagina * CART_POR_PAGINA;
    var fin    = Math.min(inicio + CART_POR_PAGINA, total);
    var rows   = cartFiltro.slice(inicio, fin);

    body.innerHTML = rows.map(function(r) {
      var nombre = escH((r['Titulo'] ? r['Titulo'] + ' ' : '') + (r['Apellido y Nombres'] || ''));
      var esp    = escH(r['Codigo Especialidad'] || '');
      var dir    = escH(r['Direccion'] || '');
      var cp     = escH(r['Cod.Local'] || r['Código Localidad'] || '');
      var tel    = escH(r['Telefono'] || '');
      var webVal = String(r['Pagina Web'] || '').trim();
      var web    = webVal ? '<a class="cart-web-link" href="' + (webVal.startsWith('http') ? '' : 'http://') + escH(webVal) + '" target="_blank" rel="noopener">&#x1F310;</a>' : '';
      return '<tr><td>' + nombre + '</td><td>' + esp + '</td><td>' + dir + '</td><td>' + cp + '</td><td>' + tel + '</td><td>' + web + '</td></tr>';
    }).join('');

    status.textContent = 'Mostrando ' + (inicio+1) + '–' + fin + ' de ' + total + ' prestadores' +
      (total < cartData.length ? ' (filtrados de ' + cartData.length + ')' : '') + '.';

    var btnHtml = '';
    var desde = Math.max(0, cartPagina - 4);
    var hasta  = Math.min(nPags - 1, desde + 9);
    if (cartPagina > 0)         btnHtml += '<button class="cart-page-btn" onclick="irPagCart(' + (cartPagina-1) + ')">&lsaquo;</button>';
    for (var p = desde; p <= hasta; p++) {
      btnHtml += '<button class="cart-page-btn' + (p === cartPagina ? ' on' : '') + '" onclick="irPagCart(' + p + ')">' + (p+1) + '</button>';
    }
    if (cartPagina < nPags - 1) btnHtml += '<button class="cart-page-btn" onclick="irPagCart(' + (cartPagina+1) + ')">&rsaquo;</button>';
    pages.innerHTML = btnHtml;
  }

  window.irPagCart = function(p) { cartPagina = p; renderCartilla(); goTo('cartilla'); };

  function escH(s) {
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

"""
html = html.replace(
    '  var TARGETS = [',
    cart_js + '  var TARGETS = [',
    1
)

# ---- 5. SEC_IDS agregar cartilla ----
html = html.replace(
    "var SEC_IDS   = ['dashboard','planes','copagos','documentacion','gestion','directorio'];",
    "var SEC_IDS   = ['dashboard','planes','copagos','documentacion','gestion','directorio','cartilla'];",
    1
)

with open(path, 'w', encoding='utf-8') as f:
    f.write(html)

print('Verificaciones:')
print('  CSS cartilla:', '.cart-controls' in html)
print('  Nav Cartilla:', '>Cartilla<' in html)
print('  Seccion HTML:', 'id="cartilla"' in html)
print('  JS cartilla:', 'cargarCartilla' in html)
print('  SheetJS CDN:', 'sheetjs.com' in html)
print('  SEC_IDS actualizado:', "'cartilla'" in html)
print('  Tamanio KB:', len(html.encode('utf-8')) // 1024)
