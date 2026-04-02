import NewsCard from "./NewsCard";

interface Article {
  id: string;
  title: string;
  subtitle?: string | null;
  category: string;
  image_url?: string | null;
  author: string;
  published_at?: string | null;
  featured?: boolean;
}

interface NewsSectionProps {
  title: string;
  articles: Article[];
}

const NewsSection = ({ title, articles }: NewsSectionProps) => {
  if (articles.length === 0) return null;

  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <section className="mb-10">
      <h2 className="section-title">{title}</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <NewsCard {...featured} featured />
        <div className="space-y-4">
          {rest.map((article) => (
            <NewsCard key={article.id} {...article} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
