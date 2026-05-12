import { getAllUsers } from "@/lib/actions/admin.actions";
import UsersTable from "@/components/dashboard/UsersTable";
import Link from "next/link";

interface Props {
    searchParams: Promise<{ page?: string; search?: string }>;
}

export default async function AdminUsersPage({ searchParams }: Props) {
    const { page: pageParam, search } = await searchParams;
    const page = Number(pageParam) || 1;

    const { users, total, pages } = await getAllUsers(page, search);

    return (
        <div className="space-y-6 pt-2 max-w-7xl">

            {/* ── Header ── */}
            <div className="flex items-end justify-between gap-4">
                <div>
                    <p className="text-[10px] text-primary uppercase tracking-[0.4em] font-semibold mb-2 flex items-center gap-2">
                        <span className="h-px w-6 bg-primary inline-block" />
                        Admin
                    </p>
                    <h1
                        className="text-4xl sm:text-5xl font-black text-white uppercase leading-none flex items-baseline gap-3"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        Users
                        <span className="text-neutral-700 text-2xl">{total}</span>
                    </h1>
                </div>
            </div>

            {/* ── Table ── */}
            <UsersTable users={users} />

            {/* ── Pagination ── */}
            {pages > 1 && (
                <div className="flex justify-center gap-2 pt-2">
                    {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                        <Link
                            key={p}
                            href={`?page=${p}`}
                            className={`w-9 h-9 flex items-center justify-center rounded-xl text-xs
                                        font-black uppercase transition-colors
                                        ${p === page
                                    ? "bg-primary text-black"
                                    : "bg-neutral-900 border border-white/5 text-neutral-500 hover:text-white"
                                }`}
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            {p}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}