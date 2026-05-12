import MenuClient from "@/components/menu/MenuClient";
import { getProducts } from "@/lib/actions/product.actions";
import { FOOD_CATEGORIES } from "@/lib/constants";

interface MenuPageProps {
    searchParams: Promise<{
        category?: string;
        search?: string;
        sort?: string;
    }>;
}

export const metadata = {
    title: "Menu | Arachchi Restaurant",
    description: "Browse our full menu — from Arachchi Specials to fresh juices.",
};

export default async function Menu({ searchParams }: MenuPageProps) {

    const resolvedSearchParams = await searchParams;

    const category = resolvedSearchParams.category;
    const search = resolvedSearchParams.search;
    const sort = resolvedSearchParams.sort;

    // Match exact casing from database enum
    const matchedCategory = FOOD_CATEGORIES.find(
        (c) => c.toLowerCase() === category?.toLowerCase()
    );
    const activeCategory = matchedCategory || "All";

    // Fetch ALL products so the client-side UI can instantly switch tabs without empty results
    const { data: products } = await getProducts({});

    return (
        <div className="min-h-screen w-full self-stretch bg-neutral-950">

            {/* ___ Hero Banner ___ */}
            <div className="relative w-full overflow-hidden bg-neutral-950 border-b border-white/5 pt-8">

                {/* Grain */}
                <div
                    className="pointer-events-none absolute inset-0 opacity-[0.035]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                        backgroundSize: "160px",
                    }}
                />

                {/* Giant ghost text */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
                    <span
                        className="select-none whitespace-nowrap text-[22vw] font-black uppercase leading-none tracking-tighter text-white/2.5"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        MENU
                    </span>
                </div>

                {/* Amber glow blob */}
                <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-[80px]" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 text-center">
                    <p className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-primary font-semibold mb-4">
                        <span className="h-px w-6 bg-primary" />
                        Arachchi Restaurant
                        <span className="h-px w-6 bg-primary" />
                    </p>
                    <h1
                        className="text-5xl sm:text-7xl md:text-8xl font-black uppercase leading-[0.9] text-white mb-6"
                        style={{ fontFamily: "'Oswald', sans-serif" }}
                    >
                        Our <span className="text-primary italic">Full</span> Menu
                    </h1>
                    <p className="text-neutral-400 text-sm md:text-base max-w-md mx-auto leading-relaxed">
                        {products.length} dishes crafted with love
                        {activeCategory !== "All" ? ` · Showing ${activeCategory}` : " · Browse every category"}
                    </p>
                </div>
            </div>

            {/* ___ Menu Content ___ */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16">
                <MenuClient
                    initialProducts={products}
                    categories={["All", ...FOOD_CATEGORIES]}
                    initialCategory={activeCategory}
                    initialSearch={search ?? ""}
                    initialSort={sort ?? "newest"}
                />
            </div>
        </div>
    );
}