document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  if (!header) return;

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
});
