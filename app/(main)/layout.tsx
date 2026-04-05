import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import PromoBanner from "@/components/common/PromoBanner";
import React from "react";

export default function MenuLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div>
            <PromoBanner />
            <div className="max-w-7xl mx-auto">
                <Navbar />
                {children}
            </div>
            <Footer />
        </div>
    )
}