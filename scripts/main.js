if (document.querySelector("#overlay-menu")) {
  const overlayMenu = document.querySelector("#overlay-menu");
  const overlayMenuOpen = document.querySelector("#open-overlay-menu");
  const overlayMenuClose = document.querySelector("#close-overlay-menu");

  overlayMenuOpen.addEventListener("click", () => {
    overlayMenu.classList.add("opened");
  });
  overlayMenuClose.addEventListener("click", () => {
    overlayMenu.classList.remove("opened");
  });
}

if (document.querySelector(".glide")) {
  new Glide(".glide", {
    type: "slider",
    rewind: false,
    gap: 0,
  }).mount();
}
