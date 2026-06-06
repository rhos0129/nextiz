import Link from "next/link";
import { getPostListItems } from "@/lib/posts/queries";
import { formatDateTime } from "@/lib/utils/format-datetime";

export default async function PostListPage() {
  const postListItems = await getPostListItems();

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Nextiz
        </h1>
        <Link
          href="/posts/new"
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          글 작성
        </Link>
      </div>

      {postListItems.length === 0 ? (
        <p className="text-zinc-500">게시글이 없습니다.</p>
      ) : (
        <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white">
          {postListItems.map((post) => (
            <li key={post.id}>
              <Link
                href={`/posts/${post.id}`}
                className="flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-zinc-50"
              >
                <span className="font-medium text-zinc-900">{post.title}</span>
                <time
                  dateTime={post.created_at}
                  className="shrink-0 text-sm text-zinc-500"
                >
                  {formatDateTime(post.created_at)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
