import { HttpClient } from './http-client';

export class NewsService {

    constructor(private httpClient: HttpClient) {}

    async getLatestNews() {
        console.log('Obteniendo noticias de la reserva biológica...');

        return await this.httpClient.get(
            'https://jsonplaceholder.typicode.com/posts'
        );
    }

}

export class PhotosService {

    constructor(private httpClient: HttpClient) {}

    async getGallery() {

        return await this.httpClient.get(
            'https://jsonplaceholder.typicode.com/photos'
        );
    }

}