import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Articles from "../components/Articles";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#051020] font-sans antialiased selection:bg-[#10d4a4] selection:text-[#051020]">
      <Navbar />
      <main className="bg-[#f8fafc]">
        <Hero />
        <Features />
        <Articles />
      </main>
      <Footer />
    </div>
  );
}
