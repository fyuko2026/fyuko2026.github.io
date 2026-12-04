document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll('.gnav a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      var target = document.querySelector(link.hash);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", link.hash);
    });
  });

  var pageTop = document.getElementByById("js-page-top");
  if (pageTop) {
    pageTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.pushState(null, "", "#");
    });
  }
});
