import { createSupabaseClient } from "@/lib/supabase/client";
import type { PostDetail, PostInput } from "@/lib/types/post";

const POST_DETAIL_COLUMNS = "id, title, content, created_at";

/** Supabase posts 테이블에 새 게시글을 생성합니다. */
export async function createPost(input: PostInput): Promise<PostDetail> {
  const supabaseClient = createSupabaseClient();

  // LEARN: PostgreSQL의 RETURNING 문법을 활용한 단일 쿼리
  // insert, select 쿼리를 두번 실행하는 것이 아니라 한 번에 실행하여 네트워크 요청을 1회로 최적화
  // 내부적으로 DB가 데이터를 삽입하자마자 그 결과를 바로 리턴하는 구조
  // 네트워크 요청을 1회로 최적화하여 생성된 ID 기반의 상세 페이지 이동 처리 속도 개선
  const { data, error } = await supabaseClient
    .from("posts")
    .insert({
      title: input.title,
      content: input.content,
    })
    .select(POST_DETAIL_COLUMNS)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

/** Supabase posts 테이블의 게시글을 수정하고 updated_at을 갱신합니다. */
export async function updatePost(
  postId: string,
  input: PostInput,
): Promise<PostDetail> {
  const supabaseClient = createSupabaseClient();

  const { data, error } = await supabaseClient
    .from("posts")
    .update({
      title: input.title,
      content: input.content,
      updated_at: new Date().toISOString(),
    })
    .eq("id", postId)
    .select(POST_DETAIL_COLUMNS)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

/** Supabase posts 테이블에서 게시글을 삭제합니다. */
export async function deletePost(postId: string): Promise<void> {
  const supabaseClient = createSupabaseClient();

  const { error } = await supabaseClient.from("posts").delete().eq("id", postId);

  if (error) {
    throw new Error(error.message);
  }
}
