const links = [...document.querySelectorAll(".feature-nav a")];
const panels = links.map((link) => document.querySelector(link.hash));
function selectFeature() {
  const selected = Math.max(
    0,
    links.findIndex((link) => link.hash === location.hash),
  );
  links.forEach((link, index) => {
    link.setAttribute("aria-current", String(index === selected));
    panels[index].hidden = index !== selected;
  });
}
links.forEach((link) =>
  link.addEventListener("click", (event) => {
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    )
      return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    selectFeature();
  }),
);
window.addEventListener("popstate", selectFeature);
window.addEventListener("hashchange", selectFeature);
selectFeature();
