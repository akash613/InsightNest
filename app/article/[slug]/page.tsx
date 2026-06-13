import { articles } from "@/data/articles";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const article = articles.find(
    (item) => item.slug === slug
  );

  if (!article) {
    return <h1>Article Not Found</h1>;
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-4xl mx-auto">
        <p className="text-blue-400">
          {article.category}
        </p>

        <h1 className="text-5xl font-bold mt-4 mb-6">
          {article.title}
        </h1>

        <article className="text-lg leading-8 text-slate-300">
          {article.content}
        </article>
      </div>
    </main>
  );
}