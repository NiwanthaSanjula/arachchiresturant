interface Props {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    sub?: string;
    color?: "primary" | "green" | "blue" | "purple";
}

const COLOR_MAP = {
    primary: "bg-primary/10 text-primary border-primary/20",
    green: "bg-green-500/10 text-green-400 border-green-500/20",
    blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
};

export default function StatsCard({ title, value, icon, sub, color = "primary" }: Props) {
    return (
        <div className="bg-neutral-900 border border-white/5 rounded-2xl p-5">
            <div className="flex items-start justify-between mb-4">
                <p className="text-neutral-500 text-xs uppercase tracking-widest">{title}</p>
                <div className={`p-2.5 rounded-xl border ${COLOR_MAP[color]}`}>
                    {icon}
                </div>
            </div>
            <p className="text-3xl font-black text-white font-oswald">{value}</p>
            {sub && <p className="text-neutral-600 text-xs mt-1">{sub}</p>}
        </div>
    );
}