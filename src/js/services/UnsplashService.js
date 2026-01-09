//HACE EL FETCH A LA API DE UNSPLASH

export class UnsplashService {
  constructor() {
    this.baseUrl = "https://api.unsplash.com";
    this.accessKey = import.meta.env.VITE_UNSPLASH_KEY;
  }

  async searchPhotos(query, perPage = 15) {
    try {
      const response = await fetch(
        `${this.baseUrl}/search/photos?query=${query}&per_page=${perPage}`,
        {
          headers: {
            Authorization: `Client-ID ${this.accessKey}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Error en la petición a Unsplash");
      }

      const data = await response.json();
      return data.results;
    } catch (error) {
      console.error(error);
      return [];
    }
  }

  async getInitialPhotos(perPage = 15) {
    try {
      const response = await fetch(
        `${this.baseUrl}/photos/random?count=${perPage}`,
        {
          headers: {
            Authorization: `Client-ID ${this.accessKey}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Error en la petición inicial");
      }

      return await response.json();
    } catch (error) {
      console.error(error);
      return [];
    }
  }
}
