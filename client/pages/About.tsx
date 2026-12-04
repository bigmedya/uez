import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ABOUT_PARAGRAPHS } from "@shared/summit2027";
export default function About() {
  return (
    <div className="min-h-screen">
      <div className="bg-purple-dark">
        <Header />
      </div>
      <main className="bg-gray-light py-16 lg:py-24">
        <article className="max-w-4xl mx-auto px-6">
          <p className="text-purple-primary tracking-widest text-sm mb-6">
            HAKKIMIZDA
          </p>
          <h1 className="text-4xl lg:text-6xl text-purple-dark font-semibold mb-12">
            16 yıllık marka
          </h1>
          {ABOUT_PARAGRAPHS.map((p) => (
            <p
              key={p.slice(0, 30)}
              className="text-gray-text text-lg leading-relaxed mb-7"
            >
              {p}
            </p>
          ))}
        </article>
      </main>
      <Footer />
    </div>
  );
}
