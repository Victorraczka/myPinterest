//PUNTO DE ENTREGA GENERAL

import "../styles/main.scss";

import { UnsplashService } from "./services/UnsplashService.js";
import { Gallery } from "./components/Gallery.js";
import { SearchForm } from "./components/SearchForm.js";

const unsplash = new UnsplashService();
const gallery = new Gallery(".gallery");
new SearchForm(".search-form", gallery, unsplash);

const logo = document.querySelector(".logo");

async function loadInitialPhotos() {
  const photos = await unsplash.getInitialPhotos();
  gallery.renderImages(photos);
}

logo.addEventListener("click", () => {
  loadInitialPhotos();
});

loadInitialPhotos();