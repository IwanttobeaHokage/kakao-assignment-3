import { notFound } from "next/navigation";
import { getTodo } from "../../actions";
import TodoEditForm from "./TodoEditForm";

export default async function EditTodoPage({
  params,
  searchParams,
}: {
  params: Promise<{ todoId: string }>;
  searchParams: Promise<{ filter?: string; search?: string }>;
}) {
  const { todoId } = await params;
  const { filter, search } = await searchParams;
  const todo = await getTodo(Number(todoId));

  if (!todo) {
    notFound();
  }

  return (
    <main className="max-w-lg mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">Todo 수정</h1>
      <TodoEditForm todo={todo} filter={filter} search={search} />
    </main>
  );
}
