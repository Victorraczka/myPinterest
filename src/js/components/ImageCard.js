//RESPRESENTAMOS UN BLOQUE DE IMAGEN

export class ImageCard {
  constructor(photo) {
    this.photo = photo;
  }

  render() {
    const article = document.createElement("article");
    article.classList.add("card");

    article.innerHTML = `
      <img 
        src="${this.photo.urls.small}" 
        alt="${this.photo.alt_description || "Unsplash image"}"
      />

      <div class="card-info">
        <img 
          class="user-avatar"
          src="${this.photo.user.profile_image.small}" 
          alt="${this.photo.user.name}"
        />
        <span class="user-name">${this.photo.user.name}</span>
      </div>
    `;

    return article;
  }
}
