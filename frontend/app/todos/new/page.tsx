import TodoForm from "./TodoForm";

export default async function NewTodoPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string; search?: string }>;
}) {
  const { filter, search } = await searchParams;

  return (
    <main className="max-w-lg mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">새 Todo</h1>
      <TodoForm filter={filter} search={search} />
    </main>
  );
}
