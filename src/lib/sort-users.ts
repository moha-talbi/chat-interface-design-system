export type SortOption = "az" | "za" | "online";

export function sortUsers<T extends { username: string; displayName?: string | null; onlineStatus?: string | null }>(
  users: T[],
  sort: SortOption | string,
): T[] {
  const name = (u: T) => (u.displayName || u.username).toLowerCase();

  if (sort === "az")
    return [...users].sort((a, b) => name(a).localeCompare(name(b)));

  if (sort === "za")
    return [...users].sort((a, b) => name(b).localeCompare(name(a)));

  if (sort === "online")
    return [...users].sort((a, b) => {
      const ao = a.onlineStatus === "online" ? 0 : 1;
      const bo = b.onlineStatus === "online" ? 0 : 1;
      if (ao !== bo) return ao - bo;
      return name(a).localeCompare(name(b));
    });

  return users;
}
