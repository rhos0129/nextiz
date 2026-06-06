export type Post = {
  id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
};

export type PostListItem = Pick<Post, "id" | "title" | "created_at">;

export type PostDetail = Pick<Post, "id" | "title" | "content" | "created_at">;

export type CreatePostInput = Pick<Post, "title" | "content">;
