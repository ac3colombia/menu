/* Menú común de servicios de AC3, capítulo de OpenStreetMap en Colombia.
   Uso: <script src="https://…/ac3-menu.js" defer></script>
   Opciones (atributos del <script>): data-posicion="abajo-izquierda|abajo-derecha|arriba-izquierda|arriba-derecha"
   No usa cookies ni rastrea a nadie: solo lee servicios.json, que está junto a este archivo. */
(function () {
  if (window.__ac3menu) return; window.__ac3menu = true;
  var yo = document.currentScript || document.querySelector('script[src*="ac3-menu.js"]');
  var base = yo ? yo.src.replace(/[^\/]*$/, '') : '';
  var pos = (yo && yo.getAttribute('data-posicion')) || 'abajo-izquierda';
  var LOGO = base + 'ac3.png';
  var POL = 'https://www.ac3.org.co/quienes-somos/tratamiento-de-datos-personales/';
  var USO = 'https://www.ac3.org.co/servicios/politica-de-uso/';
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function vigentes(a) {
    var hoy = new Date().toISOString().slice(0, 10);
    return (a || []).filter(function (x) { return (!x.desde || x.desde <= hoy) && (!x.hasta || x.hasta >= hoy); });
  }
  function montar(datos) {
    var host = document.createElement('div'); host.id = 'ac3-menu';
    var v = pos.indexOf('arriba') === 0 ? 'top' : 'bottom', h = pos.indexOf('derecha') > 0 ? 'right' : 'left';
    host.style.cssText = 'position:fixed;' + v + ':12px;' + h + ':12px;z-index:2147483000;';
    document.body.appendChild(host);
    var r = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    var aqui = location.hostname;
    var html = '<style>' +
      ':host{all:initial}*{box-sizing:border-box;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}' +
      'button.b{width:46px;height:46px;border-radius:50%;border:1px solid #cfd6e4;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.25);cursor:pointer;padding:5px;display:block}' +
      'button.b img{width:100%;height:100%;object-fit:contain}' +
      '.p{display:none;position:absolute;' + (v === 'top' ? 'top:54px;' : 'bottom:54px;') + h + ':0;width:310px;max-height:72vh;overflow:auto;background:#fff;color:#1d2433;border:1px solid #d9dee8;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.25);padding:12px 12px 8px}' +
      '.p.on{display:block}.t{font-weight:700;font-size:15px;margin:0 0 2px}.s{font-size:12px;color:#556070;margin:0 0 10px}' +
      'h3{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#001487;margin:12px 0 4px}' +
      'a.i{display:block;text-decoration:none;color:#1d2433;padding:6px 8px;border-radius:6px}a.i:hover,a.i:focus{background:#eef1f8;outline:none}' +
      'a.i b{display:block;font-size:14px}a.i span{display:block;font-size:12px;color:#556070}a.i.aqui{background:#f3f5fa}' +
      'a.i.c{display:flex;gap:10px;align-items:center}a.i.c img{width:28px;height:28px;flex:none;border-radius:6px}a.i.c div{min-width:0}' +
      '.an{display:block;background:#fff6dd;border:1px solid #f0d58a;border-radius:8px;padding:8px;margin:0 0 8px;text-decoration:none;color:#3b2f00;font-size:13px}' +
      '.an b{display:block;font-size:14px}.pie{font-size:11px;color:#556070;margin-top:10px;border-top:1px solid #e6e9f0;padding-top:6px}.pie a{color:#556070}' +
      '@media (prefers-color-scheme:dark){.p{background:#1b2030;color:#e8ebf2;border-color:#2c3346}a.i{color:#e8ebf2}a.i:hover,a.i:focus,a.i.aqui{background:#262d42}a.i span,.s,.pie,.pie a{color:#a9b2c3}h3{color:#8fa2ff}}' +
      '</style>' +
      '<button class="b" aria-label="Servicios de AC3" aria-expanded="false" title="Servicios de AC3"><img alt="AC3" src="' + LOGO + '"></button>' +
      '<div class="p" role="dialog" aria-label="Servicios de AC3"><p class="t">AC3 · OpenStreetMap Colombia</p>' +
      '<p class="s">Servicios de la comunidad OSM en Colombia, operados por AC3</p>';
    vigentes(datos.anuncios).forEach(function (a) {
      html += '<a class="an" href="' + esc(a.url) + '" target="_blank" rel="noopener"><b>' + esc(a.titulo) + '</b>' + esc(a.texto) + '</a>';
    });
    (datos.grupos || []).forEach(function (g) {
      html += '<h3>' + esc(g.titulo) + '</h3>';
      g.items.forEach(function (it) {
        var es = false; try { es = new URL(it.url).hostname === aqui; } catch (e) {}
        var ico = it.icono ? '<img alt="" loading="lazy" src="' + esc(base + it.icono) + '">' : '';
        html += '<a class="i' + (ico ? ' c' : '') + (es ? ' aqui' : '') + '" href="' + esc(it.url) + '"' + (es ? '' : ' target="_blank" rel="noopener"') + '>' + ico + '<div><b>' + esc(it.nombre) + (es ? ' (estás aquí)' : '') + '</b><span>' + esc(it.desc) + '</span></div></a>';
      });
    });
    html += '<div class="pie"><a href="https://www.ac3.org.co/" target="_blank" rel="noopener">ac3.org.co</a> · <a href="' + POL + '" target="_blank" rel="noopener">Tratamiento de datos (Ley 1581)</a> · <a href="' + USO + '" target="_blank" rel="noopener">Política de uso</a></div></div>';
    r.innerHTML = html;
    var b = r.querySelector('button.b'), p = r.querySelector('.p');
    function poner(on) { p.classList.toggle('on', on); b.setAttribute('aria-expanded', on ? 'true' : 'false'); }
    b.addEventListener('click', function (e) { e.stopPropagation(); poner(!p.classList.contains('on')); });
    document.addEventListener('click', function (e) { if (!host.contains(e.target)) poner(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') poner(false); });
  }
  function iniciar() {
    fetch(base + 'servicios.json', { cache: 'no-cache' }).then(function (r) { return r.json(); })
      .then(montar).catch(function () { montar({ grupos: [{ titulo: 'Servicios de AC3', items: [{ nombre: 'ac3.org.co', url: 'https://www.ac3.org.co/', desc: 'Sitio de AC3' }] }] }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
