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
            <div className="">
                <Navbar>
                    <PromoBanner />
                </Navbar>
                <main className="">
                    {children}
                </main>
            </div>
            <Footer />
        </div>
    )
}