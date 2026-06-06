"use server";

import { redirect } from "next/navigation";
import { createPost, deletePost, updatePost } from "@/lib/posts/mutations";

/** 글 작성 폼을 처리하고 생성된 게시글 상세 페이지로 이동합니다. */
export async function createPostAction(formData: FormData) {
  const title = formData.get("title")?.toString().trim() ?? "";
  const content = formData.get("content")?.toString().trim() ?? "";

  if (!title) {
    throw new Error("제목을 입력해주세요.");
  }

  if (!content) {
    throw new Error("내용을 입력해주세요.");
  }

  const postDetail = await createPost({ title, content });

  redirect(`/posts/${postDetail.id}`);
}

/** 글 수정 폼을 처리하고 수정된 게시글 상세 페이지로 이동합니다. */
export async function updatePostAction(formData: FormData) {
  const postId = formData.get("postId")?.toString() ?? "";
  const title = formData.get("title")?.toString().trim() ?? "";
  const content = formData.get("content")?.toString().trim() ?? "";

  if (!postId) {
    throw new Error("게시글 ID가 없습니다.");
  }

  if (!title) {
    throw new Error("제목을 입력해주세요.");
  }

  if (!content) {
    throw new Error("내용을 입력해주세요.");
  }

  const postDetail = await updatePost(postId, { title, content });

  redirect(`/posts/${postDetail.id}`);
}

/** 게시글을 삭제하고 목록 페이지로 이동합니다. */
export async function deletePostAction(formData: FormData) {
  const postId = formData.get("postId")?.toString() ?? "";

  if (!postId) {
    throw new Error("게시글 ID가 없습니다.");
  }

  await deletePost(postId);

  redirect("/posts");
}
