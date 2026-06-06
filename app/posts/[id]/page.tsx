import Link from "next/link";
import { notFound } from "next/navigation";
import { deletePostAction } from "@/lib/posts/actions";
import { getPostDetailById } from "@/lib/posts/queries";
import { formatDateTime } from "@/lib/utils/format-datetime";

type PostDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const { id: postId } = await params;
  const postDetail = await getPostDetailById(postId);

  if (!postDetail) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 py-12">
      <Link
        href="/posts"
        className="mb-6 inline-block text-sm text-zinc-500 transition-colors hover:text-zinc-900"
      >
        ← 목록으로
      </Link>

      <article className="rounded-lg border border-zinc-200 bg-white p-6">
        <header className="mb-6 border-b border-zinc-100 pb-4">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
              {postDetail.title}
            </h1>
            <div className="flex shrink-0 items-center gap-2">
              <Link
                href={`/posts/${postId}/edit`}
                className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
              >
                수정
              </Link>
              <form action={deletePostAction}>
                <input type="hidden" name="postId" value={postId} />
                <button
                  type="submit"
                  className="rounded-md border border-red-300 px-3 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                >
                  삭제
                </button>
              </form>
            </div>
          </div>
          <time
            dateTime={postDetail.created_at}
            className="mt-2 block text-sm text-zinc-500"
          >
            {formatDateTime(postDetail.created_at)}
          </time>
        </header>

        <div className="whitespace-pre-wrap leading-relaxed text-zinc-700">
          {postDetail.content}
        </div>
      </article>
    </main>
  );
}
