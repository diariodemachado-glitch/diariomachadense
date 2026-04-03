import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsSection from "@/components/NewsSection";
import { usePublishedArticles } from "@/hooks/useArticles";
import { Skeleton } from "@/components/ui/skeleton";
import AdBanner from "@/components/AdBanner";

const categoryLabels: Record<string, string> = {
  local: "Machado",
  regiao: "Região",
  minas_gerais: "Minas Gerais",
  brasil: "Brasil",
  mundo: "Mundo",
  esporte: "Esporte",
};

const Index = () => {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get("categoria");

  const { data: articles, isLoading } = usePublishedArticles(categoryFilter || undefined);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-64 w-full rounded-lg" />
            </div>
          ))}
        </div>
      );
    }

    if (!articles || articles.length === 0) {
      return (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg font-body">
            Nenhuma notícia publicada ainda.
          </p>
          <p className="text-muted-foreground text-sm font-body mt-2">
            Acesse o painel administrativo para adicionar notícias.
          </p>
        </div>
      );
    }

    if (categoryFilter) {
      return (
        <NewsSection
          title={categoryLabels[categoryFilter] || categoryFilter}
          articles={articles}
        />
      );
    }

    // Group by category
    const grouped: Record<string, typeof articles> = {};
    for (const a of articles) {
      if (!grouped[a.category]) grouped[a.category] = [];
      grouped[a.category]!.push(a);
    }

    const order = ["local", "regiao", "minas_gerais", "brasil", "mundo", "esporte"];
    return order.map((cat) =>
      grouped[cat] ? (
        <NewsSection
          key={cat}
          title={categoryLabels[cat]}
          articles={grouped[cat]!}
        />
      ) : null
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container py-8">{renderContent()}</main>
      <Footer />
    </div>
  );
};

export default Index;
