import { Link } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

interface NewsCardProps {
  id: string;
  title: string;
  subtitle?: string | null;
  category: string;
  image_url?: string | null;
  author: string;
  published_at?: string | null;
  featured?: boolean;
}

const categoryLabels: Record<string, string> = {
  local: "Local",
  minas_gerais: "Minas Gerais",
  brasil: "Brasil",
  mundo: "Mundo",
};

const NewsCard = ({ id, title, subtitle, category, image_url, author, published_at, featured }: NewsCardProps) => {
  const timeAgo = published_at
    ? formatDistanceToNow(new Date(published_at), { addSuffix: true, locale: ptBR })
    : "";

  if (featured) {
    return (
      <Link to={`/noticia/${id}`} className="block group">
        <article className="relative overflow-hidden rounded-lg bg-card news-card-hover">
          {image_url && (
            <div className="aspect-[16/9] overflow-hidden">
              <img
                src={image_url}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          )}
          <div className="p-6">
            <span className="category-badge mb-3">{categoryLabels[category] || category}</span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-card-foreground mt-3 group-hover:text-primary transition-colors leading-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="text-muted-foreground mt-2 text-lg font-body leading-relaxed">{subtitle}</p>
            )}
            <div className="flex items-center gap-3 mt-4 text-xs text-muted-foreground font-body">
              <span>{author}</span>
              {timeAgo && (
                <>
                  <span>•</span>
                  <span>{timeAgo}</span>
                </>
              )}
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link to={`/noticia/${id}`} className="block group">
      <article className="flex gap-4 bg-card rounded-lg overflow-hidden news-card-hover p-4">
        {image_url && (
          <div className="w-28 h-28 flex-shrink-0 rounded overflow-hidden">
            <img
              src={image_url}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <span className="category-badge text-[10px] mb-1">{categoryLabels[category] || category}</span>
          <h3 className="font-serif font-bold text-card-foreground mt-1 group-hover:text-primary transition-colors leading-snug line-clamp-2">
            {title}
          </h3>
          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground font-body">
            <span>{author}</span>
            {timeAgo && (
              <>
                <span>•</span>
                <span>{timeAgo}</span>
              </>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
};

export default NewsCard;
