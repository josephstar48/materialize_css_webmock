// Initialize Materialize components
document.addEventListener("DOMContentLoaded", function() {
  const elems = document.querySelectorAll(".sidenav");
  M.Sidenav.init(elems);

  // Highlight active nav & footer links
  const currentPage = window.location.pathname.split("/").pop();
  document.querySelectorAll("nav a, footer a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
});
