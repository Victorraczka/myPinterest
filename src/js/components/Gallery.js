//REDERIZAMOS TODAS LAS TARJETAS

import { ImageCard } from "./ImageCard.js";

export class Gallery {
  constructor(selector) {
    this.container = document.querySelector(selector);
  }

  clear() {
    this.container.innerHTML = "";
  }

  renderImages(photos) {
    this.clear();

    photos.forEach((photo) => {
      const card = new ImageCard(photo);
      this.container.appendChild(card.render());
    });
  }
}
