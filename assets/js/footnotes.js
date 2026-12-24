(function () {
  var fn = document.querySelector(".footnotes");
  if (!fn) return;
  var n = fn.querySelectorAll("li").length;
  var d = document.createElement("details");
  d.className = "sources";
  var s = document.createElement("summary");
  s.textContent = "Sources (" + n + ")";
  fn.parentNode.insertBefore(d, fn);
  d.appendChild(s);
  d.appendChild(fn);
  function openFor(hash) {
    if (hash && hash.indexOf("#fn:") === 0) d.open = true;
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.footnote");
    if (a) openFor(a.getAttribute("href"));
  });
  openFor(location.hash);
})();
