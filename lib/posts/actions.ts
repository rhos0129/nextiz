"use server";

import { redirect } from "next/navigation";
import { createPost } from "@/lib/posts/mutations";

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
