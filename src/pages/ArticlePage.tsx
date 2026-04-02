import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useArticle } from "@/hooks/useArticles";
import { Skeleton } from "@/components/ui/skeleton";

const categoryLabels: Record<string, string> = {
  local: "Local",
  minas_gerais: "Minas Gerais",
  brasil: "Brasil",
  mundo: "Mundo",
};

const ArticlePage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: article, isLoading } = useArticle(id || "");

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container py-8 max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-body mb-6"
        >
          <ArrowLeft size={16} />
          Voltar às notícias
        </Link>

        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-64 w-full rounded-lg" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        ) : article ? (
          <article>
            <span className="category-badge">
              {categoryLabels[article.category] || article.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-serif font-black text-foreground mt-4 leading-tight">
              {article.title}
            </h1>
            {article.subtitle && (
              <p className="text-xl text-muted-foreground mt-3 font-body leading-relaxed">
                {article.subtitle}
              </p>
            )}
            <div className="flex items-center gap-3 mt-4 text-sm text-muted-foreground font-body border-b border-border pb-4">
              <span className="font-semibold">{article.author}</span>
              {article.published_at && (
                <>
                  <span>•</span>
                  <time>
                    {format(new Date(article.published_at), "d 'de' MMMM 'de' yyyy, HH:mm", {
                      locale: ptBR,
                    })}
                  </time>
                </>
              )}
            </div>
            {article.image_url && (
              <div className="mt-6 rounded-lg overflow-hidden">
                <img
                  src={article.image_url}
                  alt={article.title}
                  className="w-full object-cover"
                />
              </div>
            )}
            <div className="mt-8 prose prose-lg max-w-none font-body text-foreground leading-relaxed whitespace-pre-wrap">
              {article.content}
            </div>
          </article>
        ) : (
          <p className="text-center text-muted-foreground py-20 font-body">
            Notícia não encontrada.
          </p>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ArticlePage;
