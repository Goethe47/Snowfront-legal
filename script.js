"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("#section-links");
  if (!nav) return;
  const headings = Array.from(document.querySelectorAll(".sheet h2"));
  const links = headings.map((heading, index) => {
    heading.id = heading.id || heading.textContent.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section-" + index;
    const link = document.createElement("a");
    link.href = "#" + heading.id;
    link.textContent = heading.textContent;
    nav.append(link);
    return link;
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => link.classList.toggle("active", link.hash === "#" + entry.target.id));
        }
      });
    }, { rootMargin: "-5% 0px -80% 0px" });
    headings.forEach(heading => observer.observe(heading));
  }
});
