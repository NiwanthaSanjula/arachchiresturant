import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getMyProfile } from "@/lib/actions/user.actions";
import { getMyOrders } from "@/lib/actions/order.actions";
import ProfileForm from "@/components/profile/ProfileForm";
import ChangePassword from "@/components/profile/ChangePassword";
import Link from "next/link";
import Image from "next/image";
import { FiPackage, FiMapPin, FiUser, FiLock, FiArrowRight } from "react-icons/fi";
import { MdOutlineRestaurantMenu } from "react-icons/md";

interface OrderPreview {
    _id: string;
    total: number;
    status: string;
}

export const metadata = { title: "My Profile | Arachchi Restaurant" };

const STATUS_STYLES: Record<string, { pill: string; dot: string }> = {
    pending: { pill: "bg-yellow-500/10 text-yellow-400  border-yellow-500/20", dot: "bg-yellow-400" },
    preparing: { pill: "bg-blue-500/10   text-blue-400   border-blue-500/20", dot: "bg-blue-400" },
    delivered: { pill: "bg-green-500/10  text-green-400  border-green-500/20", dot: "bg-green-400" },
    cancelled: { pill: "bg-red-500/10    text-red-400    border-red-500/20", dot: "bg-red-400" },
};

// ── Shared card shell ──────────────────────────────────────────────
function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={`bg-neutral-900 border border-white/5 rounded-2xl ${className}`}>
            {children}
        </div>
    );
}

// ── Section header inside a card ──────────────────────────────────
function SectionHead({ icon, label }: { icon: React.ReactNode; label: string }) {
    return (
        <div className="flex items-center gap-2 mb-6">
            <span className="text-primary">{icon}</span>
            <h2
                className="font-black uppercase tracking-wider text-white text-sm"
                style={{ fontFamily: "'Oswald', sans-serif" }}
            >
                {label}
            </h2>
        </div>
    );
}

export default async function ProfilePage() {
    const session = await auth();
    if (!session) redirect("/login?callbackUrl=/profile");

    const [{ data: user }, { data: orders }] = await Promise.all([
        getMyProfile(),
        getMyOrders(),
    ]);

    if (!user) redirect("/login");

    const isGoogleUser = !user.password;

    return (
        <div className="relative min-h-screen w-full self-stretch bg-neutral-950 overflow-x-hidden">

            {/* Grain */}
            <div
                className="pointer-events-none fixed inset-0 z-0 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                    backgroundSize: "160px",
                }}
            />
            {/* Glow */}
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-primary/8 rounded-full blur-[100px]" />

            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-28 pb-20 space-y-8">

                {/* ── Hero header card ── */}
                <Card className="p-6 sm:p-8">
                    <div className="flex  sm:items-center gap-6">

                        {/* Avatar */}
                        <div className="relative shrink-0">
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden
                                            bg-neutral-800 border border-white/8">
                                {user.image ? (
                                    <Image src={user.image} alt={user.name} fill className="object-cover rounded-full" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <FiUser className="w-8 h-8 text-neutral-600" />
                                    </div>
                                )}
                            </div>
                            {/* Online dot */}
                            <span className="absolute bottom-1 right-0 w-4 h-4 bg-green-400 animate-pulse rounded-full border-2 border-neutral-900" />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] uppercase tracking-[0.4em] text-primary font-semibold mb-1">
                                Member Account
                            </p>
                            <h1
                                className="text-sm sm:text-4xl font-black uppercase leading-tight text-white truncate"
                                style={{ fontFamily: "'Oswald', sans-serif" }}
                            >
                                {user.name}
                            </h1>
                            <p className="text-neutral-500 text-sm mt-1">{user.email}</p>
                        </div>

                        {/* Role badge */}
                        <span className="self-start sm:self-center shrink-0 px-4 py-1.5 rounded-full
                                         bg-primary/10 border border-primary/20
                                         text-primary text-[10px] font-black uppercase tracking-widest"
                            style={{ fontFamily: "'Oswald', sans-serif" }}
                        >
                            {user.role}
                        </span>
                    </div>

                    {/* Stats strip */}
                    <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-3 divide-x divide-white/5">
                        {[
                            { label: "Orders", value: orders.length },
                            { label: "Delivered", value: (orders as OrderPreview[]).filter((o) => o.status === "delivered").length },
                            { label: "Pending", value: (orders as OrderPreview[]).filter((o) => o.status === "pending").length },
                        ].map((stat) => (
                            <div key={stat.label} className="flex flex-col items-center py-1 px-4">
                                <span
                                    className="text-2xl font-black text-primary leading-none"
                                    style={{ fontFamily: "'Oswald', sans-serif" }}
                                >
                                    {stat.value}
                                </span>
                                <span className="text-neutral-600 text-[10px] uppercase tracking-widest mt-1">
                                    {stat.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* ── Two-column grid ── */}
                <div className="grid md:grid-cols-2 gap-6">

                    {/* ── Left column ── */}
                    <div className="space-y-6">

                        {/* Personal info */}
                        <Card className="p-6">
                            <SectionHead icon={<FiUser className="w-4 h-4" />} label="Personal Info" />
                            <ProfileForm initialName={user.name} initialPhone={user.phone || ""} />
                        </Card>

                        {/* Security */}
                        <Card className="p-6">
                            <SectionHead icon={<FiLock className="w-4 h-4" />} label="Security" />
                            <ChangePassword isGoogleUser={isGoogleUser} />
                        </Card>
                    </div>

                    {/* ── Right column ── */}
                    <div className="space-y-6">

                        {/* Recent orders */}
                        <Card className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2">
                                    <span className="text-primary"><FiPackage className="w-4 h-4" /></span>
                                    <h2
                                        className="font-black uppercase tracking-wider text-white text-sm"
                                        style={{ fontFamily: "'Oswald', sans-serif" }}
                                    >
                                        Recent Orders
                                    </h2>
                                </div>
                                <Link
                                    href="/my-orders"
                                    className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest
                                               text-neutral-500 hover:text-primary transition-colors font-semibold"
                                >
                                    View all <FiArrowRight className="w-3 h-3" />
                                </Link>
                            </div>

                            {orders.length === 0 ? (
                                <div className="flex flex-col items-center py-10 text-center">
                                    <div className="w-14 h-14 rounded-2xl bg-neutral-800 border border-white/5
                                                    flex items-center justify-center mb-4">
                                        <FiPackage className="w-6 h-6 text-neutral-600" />
                                    </div>
                                    <p className="text-neutral-500 text-sm mb-3">No orders yet</p>
                                    <Link
                                        href="/menu"
                                        className="inline-flex items-center gap-2 bg-primary hover:bg-white
                                                   text-black text-[10px] font-black uppercase tracking-widest
                                                   px-4 py-2 rounded-full transition-colors"
                                        style={{ fontFamily: "'Oswald', sans-serif" }}
                                    >
                                        <MdOutlineRestaurantMenu className="w-3.5 h-3.5" />
                                        Browse Menu
                                    </Link>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {(orders as OrderPreview[]).slice(0, 3).map((order) => {
                                        const s = STATUS_STYLES[order.status] ?? STATUS_STYLES.pending;
                                        return (
                                            <div
                                                key={order._id}
                                                className="flex items-center justify-between
                                                           bg-neutral-800/60 border border-white/5
                                                           rounded-xl px-4 py-3"
                                            >
                                                <div>
                                                    <p className="text-[10px] text-neutral-600 font-mono tracking-wider">
                                                        #{order._id.slice(-8).toUpperCase()}
                                                    </p>
                                                    <p
                                                        className="text-white font-black text-base leading-tight mt-0.5"
                                                        style={{ fontFamily: "'Oswald', sans-serif" }}
                                                    >
                                                        Rs. {order.total.toLocaleString()}
                                                    </p>
                                                </div>
                                                <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold
                                                                  uppercase tracking-widest px-3 py-1.5 rounded-full border
                                                                  ${s.pill}`}
                                                >
                                                    <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                                                    {order.status}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </Card>

                        {/* Delivery addresses shortcut */}
                        <Card className="p-6">
                            <SectionHead icon={<FiMapPin className="w-4 h-4" />} label="Delivery Addresses" />
                            <p className="text-neutral-500 text-sm leading-relaxed mb-5">
                                Manage your saved delivery addresses from the cart when placing an order.
                            </p>
                            <Link
                                href="/cart"
                                className="inline-flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700
                                           border border-white/5 hover:border-white/10
                                           text-white text-[10px] font-black uppercase tracking-widest
                                           px-4 py-2.5 rounded-xl transition-colors duration-200"
                                style={{ fontFamily: "'Oswald', sans-serif" }}
                            >
                                <FiMapPin className="w-3.5 h-3.5 text-primary" />
                                Go to Cart
                                <FiArrowRight className="w-3 h-3 text-neutral-500" />
                            </Link>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}