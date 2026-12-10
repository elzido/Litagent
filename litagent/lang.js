/* litagent: переключение языка интерфейса RU ⇄ EN.
   Загружается после lang-dict.js. Переводит видимый текст и атрибуты placeholder/title;
   динамический контент отслеживается MutationObserver. Кнопка — в правом верхнем углу. */
(function () {
'use strict';
var KEY = 'litagent_lang';
var SEP = ' \u2194 ';            /* « ↔ » */
var CYR = /[А-Яа-яЁё]/;

var EXACT = {}, WILD = [], FRAGS = [];   /* ru -> en; [regex, ru, en]; [ruRe, ru, en] для фраз */
(function build() {
  var raw = (window.LITAGENT_DICT || '').split('\n');
  for (var i = 0; i < raw.length; i++) {
    var line = raw[i], at = line.indexOf(SEP);
    if (at <= 0) continue;
    var ru = line.slice(0, at).trim(), en = line.slice(at + SEP.length).trim();
    if (!ru || !en) continue;
    ru = ru.replace(/\u27F7/g, '\u2194');      /* «⟷» — экранированная стрелка внутри ключа */
    if (ru.indexOf('{}') >= 0) {
      var re = new RegExp('^' + ru.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\{\}/g, '(.+?)') + '$');
      WILD.push([re, en, ru.length]);
    } else {
      EXACT[ru] = en;
      FRAGS.push([new RegExp(ru.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), en, ru.length]);
    }
  }
  WILD.sort(function (a, b) { return b[2] - a[2]; });
  FRAGS.sort(function (a, b) { return b[2] - a[2]; });   /* длинные фразы раньше коротких */
})();

function lang() { try { return localStorage.getItem(KEY) === 'en' ? 'en' : 'ru'; } catch (e) { return 'ru'; } }
window.langQs = function () { return '?lang=' + (lang() === 'en' ? 'en' : 'ru'); };

function chipFragments(text) {
  var out = text, guard = 0;
  while (CYR.test(out) && guard++ < 30) {
    var before = out;
    for (var i = 0; i < FRAGS.length; i++) {
      var f = FRAGS[i];
      if (f[0].test(out)) out = out.replace(f[0], function () { return f[1]; });
    }
    if (out === before) break;
  }
  return out;
}
function lookup(text) {
  var t = text.trim();
  if (!CYR.test(t)) return null;
  t = t.replace(/\s+/g, ' ');
  if (EXACT[t]) return text.replace(text.trim(), EXACT[t]);
  for (var i = 0; i < WILD.length; i++) {
    var m = WILD[i][0].exec(t);
    if (m) {
      var out = WILD[i][1], parts = out.split('{}');
      var res = '';
      for (var k = 0; k < parts.length; k++) res += parts[k] + (m[k + 1] || '');
      return text.replace(t, res);
    }
  }
  var chipped = chipFragments(t);                          /* остаток: пофразовая замена */
  if (chipped !== t) return text.replace(t, chipped);
  return null;
}

var MUT = false;                 /* игнорируем собственные изменения DOM */
var touched = [];                /* [[node, оригинал]] для возврата на RU */

function trNode(n) {
  if (lang() !== 'en') return;
  var v = n.nodeValue;
  if (!v || !CYR.test(v)) return;
  var r = lookup(v);
  if (r !== null && r !== v) { touched.push([n, v]); MUT = true; n.nodeValue = r; MUT = false; }
}
function trAttr(el) {
  if (lang() !== 'en') return;
  var attrs = ['placeholder', 'title', 'aria-label'];
  for (var i = 0; i < attrs.length; i++) {
    var a = attrs[i], v = el.getAttribute && el.getAttribute(a);
    if (v && CYR.test(v)) {
      var r = lookup(v);
      if (r !== null) { touched.push([el, a, v]); MUT = true; el.setAttribute(a, r); MUT = false; }
    }
  }
}
function walk(root) {
  if (!root) return;
  if (root.nodeType === 3) { trNode(root); return; }
  if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
  if (root.nodeType === 1) trAttr(root);
  var w = (root.ownerDocument || document).createTreeWalker(root, 5 /* element|text */, null);
  var n;
  while ((n = w.nextNode())) {
    if (n.nodeType === 3) {
      var p = n.parentElement;
      if (!p || p.tagName === 'SCRIPT' || p.tagName === 'STYLE') continue;
      trNode(n);
    } else trAttr(n);
  }
}
function restore() {
  for (var i = 0; i < touched.length; i++) {
    var t = touched[i];
    try {
      if (t[0].nodeType === 3) { MUT = true; t[0].nodeValue = t[1]; MUT = false; }
      else if (t[0].setAttribute) { MUT = true; t[0].setAttribute(t[1], t[2]); MUT = false; }
    } catch (e) { }
  }
  touched = [];
}
function applyAll() {
  if (lang() === 'en') walk(document);
}

var obs = new MutationObserver(function (recs) {
  if (MUT || lang() !== 'en') return;
  for (var i = 0; i < recs.length; i++) {
    var r = recs[i];
    if (r.type === 'childList') for (var j = 0; j < r.addedNodes.length; j++) walk(r.addedNodes[j]);
    else if (r.type === 'characterData') trNode(r.target);
  }
});

function setLang(v) {
  try { localStorage.setItem(KEY, v); } catch (e) { }
  restore();
  document.documentElement.lang = v;
  if (v === 'en') applyAll();
  updateBtn();
  var fr = document.querySelectorAll('iframe');
  for (var i = 0; i < fr.length; i++) {
    try {
      var s = fr[i].src;
      if (s.indexOf('/modules/') >= 0) fr[i].src = s.replace(/[?&]lang=(ru|en)/, '') + (s.indexOf('?') >= 0 ? '&' : '?') + 'lang=' + v;
    } catch (e) { }
  }
}
function updateBtn() {
  var b = document.getElementById('litagent-langbtn');
  if (b) b.textContent = lang() === 'en' ? '🌐 RU' : '🌐 EN';
}
function injectBtn() {
  if (window.top !== window.self) return;      /* внутри iframe кнопка не нужна */
  var b = document.createElement('button');
  b.id = 'litagent-langbtn';
  b.textContent = '🌐 EN';
  b.title = 'Переключить язык интерфейса / Switch interface language';
  b.style.cssText = 'position:fixed;top:10px;right:12px;z-index:99999;font:12.5px/1 "Segoe UI",sans-serif;' +
    'padding:7px 12px;border-radius:16px;cursor:pointer;background:#202733;color:#dce3ec;border:1px solid #384254';
  b.onmouseenter = function () { b.style.borderColor = '#e0a437'; };
  b.onmouseleave = function () { b.style.borderColor = '#384254'; };
  b.onclick = function () { setLang(lang() === 'en' ? 'ru' : 'en'); };
  document.body.appendChild(b);
}

window.addEventListener('storage', function (e) {          /* переключение в другой вкладке/окне */
  if (e.key === KEY) { restore(); if (e.newValue === 'en') applyAll(); updateBtn(); }
});
window.LITAGENT_RELANG = setLang;

function init() {
  document.documentElement.lang = lang();
  injectBtn();
  applyAll();
  obs.observe(document, { childList: true, characterData: true, subtree: true });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
