import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 bg-lime-50 text-center">
      <h1 className="text-5xl font-extrabold text-green-600">Todo 앱</h1>
      <Link
        href="/todos"
        className="rounded-xl bg-green-500 px-6 py-3 text-lg font-semibold text-white hover:bg-green-600"
      >
        Todo 목록으로 이동
      </Link>
    </main>
  );
}
