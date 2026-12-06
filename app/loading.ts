const MIN_MS = 600;
const MAX_MS = 4000;

export const loadingScript = `(function () {
  var root = document.documentElement;
  root.classList.add("is-loading");
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var pageLoad = new Promise(function (r) {
    if (document.readyState === "complete") r();
    else addEventListener("load", function () { r(); }, { once: true });
  });
  var fonts = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.race([Promise.all([wait(${MIN_MS}), pageLoad, fonts]), wait(${MAX_MS})]).then(function () {
    root.classList.remove("is-loading");
  });
})();`;
