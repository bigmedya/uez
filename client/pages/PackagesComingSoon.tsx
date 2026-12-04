import Header from "@/components/Header";
import Footer from "@/components/Footer";
export default function PackagesComingSoon() {
  return (
    <div className="min-h-screen bg-gray-light">
      <div className="bg-purple-dark">
        <Header />
      </div>
      <main className="max-w-4xl mx-auto px-6 py-24">
        <p className="text-purple-primary tracking-widest mb-5">UEZ 2027</p>
        <h1 className="text-4xl md:text-6xl font-semibold text-purple-dark mb-8">
          Katılım Paketleri
        </h1>
        <p className="text-xl text-gray-text leading-relaxed">
          UEZ 2027 katılım paketleri ve kayıt bilgileri çok yakında bu sayfada.
        </p>
      </main>
      <Footer />
    </div>
  );
}
