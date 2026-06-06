import Link from "next/link";
import { createPostAction } from "@/lib/posts/actions";

export default function NewPostPage() {
  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 py-12">
      <Link
        href="/posts"
        className="mb-6 inline-block text-sm text-zinc-500 transition-colors hover:text-zinc-900"
      >
        ← 목록으로
      </Link>

      <h1 className="mb-8 text-2xl font-semibold tracking-tight text-zinc-900">
        글 작성
      </h1>

      <form
        action={createPostAction}
        className="space-y-6 rounded-lg border border-zinc-200 bg-white p-6"
      >
        <div>
          <label
            htmlFor="title"
            className="mb-2 block text-sm font-medium text-zinc-700"
          >
            제목
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            className="w-full rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 outline-none transition-colors focus:border-zinc-500"
            placeholder="제목을 입력하세요"
          />
        </div>

        <div>
          <label
            htmlFor="content"
            className="mb-2 block text-sm font-medium text-zinc-700"
          >
            내용
          </label>
          <textarea
            id="content"
            name="content"
            required
            rows={12}
            className="w-full resize-y rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 outline-none transition-colors focus:border-zinc-500"
            placeholder="내용을 입력하세요"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
          >
            작성하기
          </button>
        </div>
      </form>
    </main>
  );
}
