"use client";

export default function TodosError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="max-w-lg mx-auto p-8 text-center">
      <h1 className="text-xl font-bold text-red-600 mb-2">문제가 발생했어요</h1>
      <p className="text-gray-500 mb-4">{error.message}</p>
      <button
        onClick={() => reset()}
        className="rounded-lg bg-green-600 px-4 py-2 text-white"
      >
        다시 시도
      </button>
    </main>
  );
}
