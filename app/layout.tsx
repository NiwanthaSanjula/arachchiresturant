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
  title: "Food Order",
  description: "Food Order",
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
            position="bottom-right"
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
