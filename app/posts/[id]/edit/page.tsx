import Link from "next/link";
import { notFound } from "next/navigation";
import { updatePostAction } from "@/lib/posts/actions";
import { getPostDetailById } from "@/lib/posts/queries";

type EditPostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditPostPage({ params }: EditPostPageProps) {
  
  // LEARN: 폴더명 [id]에 맞춰 동적 라우팅 파라미터 추출
  const { id: postId } = await params;
  const postDetail = await getPostDetailById(postId);

  if (!postDetail) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 py-12">

      {/* 
      LEARN: Next.js의 '파일 시스템 기반 라우팅(File-system Based Routing)' 원리
      별도의 라우터 설정 없이 'app' 폴더 안의 디렉터리 구조가 그대로 웹사이트의 주소(URL)가 되는 방식
      폴더명에 대괄호를 사용한 '[id]'는 주소창에 들어오는 임의의 변하는 값을 낚아채는 '동적 라우팅' 공간을 의미
      동적 폴더 내부에는 반드시 'page.tsx'가 존재해야 Next.js가 접근 가능한 진짜 화면으로 인식함 
      */}
      <Link
        href={`/posts/${postId}`}
        className="mb-6 inline-block text-sm text-zinc-500 transition-colors hover:text-zinc-900"
      >
        ← 상세로
      </Link>

      <h1 className="mb-8 text-2xl font-semibold tracking-tight text-zinc-900">
        글 수정
      </h1>

      <form
        action={updatePostAction}
        className="space-y-6 rounded-lg border border-zinc-200 bg-white p-6"
      >
        <input type="hidden" name="postId" value={postId} />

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
            defaultValue={postDetail.title}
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
            defaultValue={postDetail.content}
            className="w-full resize-y rounded-md border border-zinc-300 px-3 py-2 text-zinc-900 outline-none transition-colors focus:border-zinc-500"
            placeholder="내용을 입력하세요"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
          >
            수정하기
          </button>
        </div>
      </form>
    </main>
  );
}
