import AboutUs from "@/components/home/AboutUs";
import CategoryCards from "@/components/home/CategoryCards";
import HeroSection from "@/components/home/HeroSection";

export default function Home() {

    return (
        <main className="flex flex-col flex-1 min-h-screen font-oswald items-center justify-center bg-zinc-50 dark:bg-black">
            <HeroSection />
            <AboutUs />
            <CategoryCards />
        </main>
    );
}
