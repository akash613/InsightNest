import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LatestArticles from "@/components/LatestArticles";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Header />
      <Hero />

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold mb-8">Trending Now</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <article className="bg-slate-900 p-6 rounded-2xl hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-3">
              Best AI Tools For Students In 2026
            </h3>
            <p className="text-slate-400">
              Discover productivity and learning tools powered by AI.
            </p>
          </article>

          <article className="bg-slate-900 p-6 rounded-2xl hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-3">
              Career Opportunities After Engineering
            </h3>
            <p className="text-slate-400">
              Explore modern career paths beyond traditional jobs.
            </p>
          </article>

          <article className="bg-slate-900 p-6 rounded-2xl hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-3">
              Smart Investment Strategies
            </h3>
            <p className="text-slate-400">
              Learn how beginners can start investing wisely.
            </p>
          </article>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 pb-20">
  <h2 className="text-3xl font-bold mb-8">Editor's Picks</h2>

  <div className="grid md:grid-cols-2 gap-6">
    <div className="bg-slate-900 rounded-2xl p-8">
      <h3 className="text-2xl font-bold">
        The Rise Of Artificial Intelligence
      </h3>

      <p className="text-slate-400 mt-4">
        How AI is changing education, business and daily life.
      </p>
    </div>

    <div className="bg-slate-900 rounded-2xl p-8">
      <h3 className="text-2xl font-bold">
        Future Careers In The Digital Era
      </h3>

      <p className="text-slate-400 mt-4">
        Discover the most in-demand skills for the next decade.
      </p>
    </div>
  </div>
</section>
<LatestArticles />
<Footer />
    </main>
  );
}