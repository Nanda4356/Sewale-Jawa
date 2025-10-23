const menuOpenButon = document.querySelector("#menu-open-button");
const menuCloseButon = document.querySelector("#menu-close-button");

menuOpenButon.addEventListener("click", () => {
  document.body.classList.toggle("show-mobile-menu")
});
menuCloseButon.addEventListener("click", () => menuOpenButon.click());
