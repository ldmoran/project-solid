import { DatabaseService } from './database-service';

export class PostService {

    private posts: any[] = [];

    constructor(
        private databaseProvider: DatabaseService
    ) {}

    async getPosts() {

        this.posts = await this.databaseProvider.getFakePosts();

        return this.posts;
    }

}