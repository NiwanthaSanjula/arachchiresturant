import type { Metadata } from "next";
import { Roboto, Oswald, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import SessionProvider from "@/components/providers/SessionProvider";
import { Toaster } from "react-hot-toast";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});
const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  // %s gets replaced with page-specific titles
  // e.g. "Menu | Arachchi Restaurant"
  title: {
    default: "Arachchi Restaurant — Fresh Food, Fast Delivery",
    template: "%s | Arachchi Restaurant",
  },
  description:
    "Order delicious handcrafted meals online. Burgers, pizza, kottu, and more. Fast delivery, fresh ingredients.",

  // Open Graph — controls how your link looks when shared on social media
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Arachchi Restaurant",
    title: "Arachchi Restaurant — Fresh Food, Fast Delivery",
    description: "Order delicious handcrafted meals online. Fast delivery, fresh ingredients.",
  },

  // Twitter card
  twitter: {
    card: "summary_large_image",
    title: "Arachchi Restaurant",
    description: "Order delicious handcrafted meals online.",
  },

  // Tells crawlers to index pages and follow links
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased dark", roboto.variable, oswald.variable, "font-sans", geist.variable)}
      suppressHydrationWarning
    >
      <body className={`min-h-full flex flex-col ${roboto.className}`}>
        <SessionProvider>
          {children}

          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: "#1f2937",
                color: '#fff',
                border: "1px solid #374151"
              }
            }}
          />
        </SessionProvider>
      </body>
    </html>
  );
}
