// app/loading.tsx
// Shown automatically by Next.js during page navigation
// while a Server Component is fetching data.
// Replaces the entire page content during the transition.

export default function LoadingPage() {
    return (
        <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                {/* Spinning ring */}
                <div className="w-12 h-12 rounded-full border-2 border-white/5
          border-t-primary animate-spin" />
                <p className="text-neutral-600 text-xs uppercase tracking-widest font-oswald">
                    Loading...
                </p>
            </div>
        </div>
    );
}