document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  if (header) {
    header.innerHTML = `
      <div class="nav-wrapper">
        <a class="site-title" href="./index.html">Joshua Ellebracht</a>
        <nav class="site-nav">
          <a href="./index.html">Home</a>
          <a href="./about.html">About Me</a>
          <a href="./teaching.html">Teaching</a>
        </nav>
      </div>
    `;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `
      <div class="footer-wrapper">
        <span>Joshua Ellebracht</span>
        <span><a href="mailto:j.ellebracht@campus.tu-berlin.de">j.ellebracht@campus.tu-berlin.de</a></span>
      </div>
    `;
  }
});
