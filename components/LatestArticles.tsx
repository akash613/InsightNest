import Link from "next/link";
export default function LatestArticles() {
  const articles = [
    {
        slug: "best-ai-tools-2026",
      title: "Top 10 AI Tools Every Student Should Know",
      category: "Technology",
    },
    {
        slug: "career-guide",
      title: "Best Career Options After B.Tech",
      category: "Career",
    },
    {
        slug: "investing-guide",
      title: "How To Start Investing With ₹1000",
      category: "Finance",
    },
    {
        slug: "productivity-habits",
      title: "7 Productivity Habits That Actually Work",
      category: "Lifestyle",
    },
    {
        slug:"jee-preparation-guide",
      title: "JEE Preparation Strategy For 2027",
      category: "Education",
    },
    {
        slug: "budget-travel-india",
      title: "Budget Travel Destinations In India",
      category: "Travel",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold mb-8">Latest Articles</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {articles.map((article, index) => (
          <div
            key={index}
            className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-blue-500 transition"
          >
            <span className="text-blue-400 text-sm">
              {article.category}
            </span>

            <Link
  href={`/article/${article.slug}`}
  className="text-xl font-semibold mt-3 block hover:text-blue-400"
>
  {article.title}
</Link>

          </div>
        ))}
      </div>
    </section>
  );
}