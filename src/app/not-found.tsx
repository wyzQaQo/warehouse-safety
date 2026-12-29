import Link from "next/link";
import "@/app/globals.css";

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="bg-[#F4F5F7] text-[#1C1F24] antialiased min-h-screen flex items-center justify-center px-6">
        <main className="max-w-lg w-full border border-[#D6DAE0] bg-white p-10 text-center">
          <div className="section-label inline-block mb-4">404 · PAGE NOT FOUND</div>
          <h1 className="text-3xl font-black tracking-[-0.03em] mb-4">
            ROUTE NOT AVAILABLE
          </h1>
          <p className="font-mono text-xs text-[#4A515B] leading-relaxed mb-7">
            The requested URL does not exist on 100guards.com. Available languages are English (EN), German (DE), French (FR), and Dutch (NL).
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-industrial btn-primary">
              HOME (EN)
            </Link>
            <Link href="/products" className="btn-industrial">
              CATALOG
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
