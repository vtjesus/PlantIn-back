import { blogCategories } from "../data/posts.data";

class PostsService {
  getPosts() {
    return blogCategories;
  }

  filterPosts(search: string) {
    const filteredCategories = blogCategories
      .map((category) => {
        const filteredPosts = category.posts.filter(
          (post) =>
            post.title.toLowerCase().includes(search.toLowerCase()) ||
            post.description.toLowerCase().includes(search.toLowerCase())
        );

        return {
          ...category,
          posts: filteredPosts,
        };
      })
      .filter((category) => category.posts.length > 0);

    return filteredCategories;
  }
}

export default new PostsService();
