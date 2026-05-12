import AboutUs from "@/components/home/AboutUs";
import CategoryCards from "@/components/home/CategoryCards";
import ContactSection from "@/components/home/ContactSection";
import FeaturedDishes from "@/components/home/FeaturedDishes";
import HeroSection from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
import TestimonialsSection from "@/components/home/TestimonialsSection";

export default function Home() {

    return (
        <main className="flex flex-col flex-1 min-h-screen font-oswald items-center justify-center bg-zinc-50 dark:bg-black">
            <HeroSection />
            <AboutUs />
            <CategoryCards />
            <FeaturedDishes />
            <HowItWorks />
            <TestimonialsSection />
            <ContactSection />
        </main>
    );
}
