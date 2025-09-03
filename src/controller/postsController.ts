
import { Request, Response } from "express";
import { blogCategories } from "../data/posts.data";
import postsService from "../service/postsService";

const getPosts = (req: Request, res: Response) => {
  const posts = postsService.getPosts();
  res.json({ blogCategories: posts });
};

const filterPosts = (req: Request, res: Response) => {
  const { search } = req.query;
  if (typeof search === "string") {
    const filteredPosts = postsService.filterPosts(search);
    res.json({ blogCategories: filteredPosts });
  } else {
    // Исправлена эта строка - добавлено значение
    const allPosts = postsService.getPosts();
    res.json({ blogCategories: allPosts });
  }
};

export default {
  getPosts,
  filterPosts,
};