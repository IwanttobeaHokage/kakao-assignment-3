import { getTodos } from "../actions";
import { todayStr } from "./date";
import WeekCalendar from "./WeekCalendar";
import QuickAddForm from "./QuickAddForm";
import FilterTabs from "./FilterTabs";
import SearchInput from "./SearchInput";
import TodoListClient from "./TodoListClient";

export default async function TodosPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string; search?: string; date?: string }>;
}) {
  const { filter, search, date } = await searchParams;
  const selectedDate = date ?? todayStr();
  const todos = await getTodos(filter, search, selectedDate);

  return (
    <main className="min-h-screen flex items-center justify-center bg-lime-50 px-4 py-10">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-xl sm:p-10">
        <h1 className="mb-6 text-center text-4xl font-extrabold text-green-600">
          Todo
        </h1>

        <WeekCalendar selectedDate={selectedDate} />
        <QuickAddForm date={selectedDate} />

        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <FilterTabs />
          <div className="sm:w-56">
            <SearchInput />
          </div>
        </div>

        <TodoListClient todos={todos} filter={filter} search={search} />
      </div>
    </main>
  );
}
