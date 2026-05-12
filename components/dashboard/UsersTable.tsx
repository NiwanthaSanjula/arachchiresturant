"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { toggleUserRole, deleteUser } from "@/lib/actions/admin.actions";
import { FiUser, FiTrash2, FiShield } from "react-icons/fi";
import toast from "react-hot-toast";

interface User {
    _id: string;
    name: string;
    email: string;
    role: string;
    image?: string;
    createdAt: string;
}

export default function UsersTable({ users: initialUsers }: { users: User[] }) {
    const [users, setUsers] = useState(initialUsers);
    const [isPending, startTransition] = useTransition();

    const handleRoleToggle = (userId: string, currentRole: string, name: string) => {
        const newRole = currentRole === "admin" ? "user" : "admin";
        if (!confirm(`Make "${name}" a ${newRole}?`)) return;

        startTransition(async () => {
            const result = await toggleUserRole(userId, currentRole);
            if (result.success) {
                setUsers((prev) =>
                    prev.map((u) => u._id === userId ? { ...u, role: result.newRole! } : u)
                );
                toast.success(`Role updated to ${result.newRole}`);
            }
        });
    };

    const handleDelete = (userId: string, name: string) => {
        if (!confirm(`Delete "${name}"? This removes their orders, reviews, and account.`)) return;

        startTransition(async () => {
            const result = await deleteUser(userId);
            if (result.success) {
                setUsers((prev) => prev.filter((u) => u._id !== userId));
                toast.success("User deleted");
            }
        });
    };

    return (
        <div className="space-y-3">
            {users.map((user) => (
                <div key={user._id}
                    className="bg-neutral-900 border border-white/5 rounded-2xl p-4 
            flex items-center gap-4">

                    {/* Avatar */}
                    <div className="relative w-12 h-12 rounded-full overflow-hidden 
            bg-neutral-800 shrink-0">
                        {user.image ? (
                            <Image src={user.image} alt={user.name} fill className="object-cover" sizes="48px" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center">
                                <FiUser className="w-5 h-5 text-neutral-600" />
                            </div>
                        )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                        <p className="text-white font-semibold text-sm truncate">{user.name}</p>
                        <p className="text-neutral-500 text-xs truncate">{user.email}</p>
                        <p className="text-neutral-600 text-[10px] mt-0.5">
                            Joined {new Date(user.createdAt).toLocaleDateString()}
                        </p>
                    </div>

                    {/* Role badge */}
                    <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest shrink-0
            ${user.role === "admin"
                            ? "bg-primary/10 text-primary border border-primary/20"
                            : "bg-neutral-800 text-neutral-500 border border-neutral-700"
                        }`}>
                        {user.role}
                    </span>

                    {/* Actions */}
                    <div className="flex items-center gap-2 shrink-0">
                        <button
                            onClick={() => handleRoleToggle(user._id, user.role, user.name)}
                            disabled={isPending}
                            title={user.role === "admin" ? "Remove admin" : "Make admin"}
                            className={`p-2 rounded-lg transition-colors ${user.role === "admin"
                                ? "text-primary hover:bg-primary/10"
                                : "text-neutral-500 hover:text-primary hover:bg-primary/10"
                                }`}
                        >
                            <FiShield className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => handleDelete(user._id, user.name)}
                            disabled={isPending}
                            className="p-2 text-neutral-500 hover:text-red-400 
                hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                            <FiTrash2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}