//CONTROLA EL INPUT Y SUBMIT

export class SearchForm{
    constructor(formSelector, gallery, unsplashService){
        this.form = document.querySelector(formSelector);
        this.input = this.form.querySelector(".search-input");
        this.gallery = gallery;
        this.unsplash = unsplashService;

        this.form.addEventListener("submit", (e) => this.handleSubmit(e));
    }

    async handleSubmit (e){
        e.preventDefault();
        const input = this.form.querySelector(".search-input");
        const query = input.value.trim();

        if (!query) return;

        const photos = await this.unsplash.searchPhoto(query);
        this.gallery.renderImages(photos);

        input.value = "";
    }
}

// CONTROLA EL INPUT Y SUBMIT

export class SearchForm {
  constructor(formSelector, gallery, unsplashService) {
    this.form = document.querySelector(formSelector);
    this.input = this.form.querySelector("input");
    this.gallery = gallery;
    this.unsplash = unsplashService;

    // Escucha submit (Enter o botón)
    this.form.addEventListener("submit", (e) => this.handleSubmit(e));
  }

  async handleSubmit(e) {
    e.preventDefault(); // Evita recargar la página
    const query = this.input.value.trim(); // Toma valor del input
    if (!query) return; // Si está vacío, no hace nada

    // Llamamos a la API
    const photos = await this.unsplash.searchPhotos(query); // O searchPhoto según tu service
    this.gallery.renderImages(photos); // Renderiza en pantalla

    this.input.value = ""; // Limpia el input
    this.input.focus(); // Opcional: vuelve a enfocar
  }
}
