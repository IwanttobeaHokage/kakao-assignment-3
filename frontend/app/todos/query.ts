export function buildTodosQuery(filter?: string, search?: string): string {
  const params = new URLSearchParams();
  if (filter && filter !== "all") params.set("filter", filter);
  if (search) params.set("search", search);
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}
