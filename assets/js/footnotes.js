(function () {
  var fn = document.querySelector(".footnotes");
  if (!fn) return;
  // Point each [n] marker straight at its source, with the source name on hover.
  document.querySelectorAll("a.footnote").forEach(function (a) {
    var li = document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1)));
    var src = li && li.querySelector("a:not(.reversefootnote)");
    if (!src) return;
    a.href = src.href;
    a.title = src.textContent;
    a.target = "_blank";
    a.rel = "noopener";
  });
  // Collapse the Sources list.
  var n = fn.querySelectorAll("li").length;
  var d = document.createElement("details");
  d.className = "sources";
  var s = document.createElement("summary");
  s.textContent = "Sources (" + n + ")";
  fn.parentNode.insertBefore(d, fn);
  d.appendChild(s);
  d.appendChild(fn);
  fn.querySelectorAll("a.reversefootnote").forEach(function (r) { r.remove(); });
})();
