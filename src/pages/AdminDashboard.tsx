import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useAllArticles, useCreateArticle, useUpdateArticle, useDeleteArticle } from "@/hooks/useArticles";
import { LogOut, Plus, Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import BannerManager from "@/components/BannerManager";
import type { Database } from "@/integrations/supabase/types";

type ArticleRow = Database["public"]["Tables"]["articles"]["Row"];

const emptyForm = {
  title: "",
  subtitle: "",
  content: "",
  category: "local" as ArticleRow["category"],
  image_url: "",
  author: "Redação",
  published: false,
  featured: false,
};

const AdminDashboard = () => {
  const [session, setSession] = useState<boolean | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);

  const navigate = useNavigate();
  const { toast } = useToast();
  const { data: articles, isLoading } = useAllArticles();
  const createArticle = useCreateArticle();
  const updateArticle = useUpdateArticle();
  const deleteArticle = useDeleteArticle();

  useEffect(() => {
    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(!!session);
      if (!session) navigate("/admin/login");
    });
    supabase.auth.getSession().then(({ data }) => {
      setSession(!!data.session);
      if (!data.session) navigate("/admin/login");
    });
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        image_url: form.image_url || null,
        subtitle: form.subtitle || null,
        published_at: form.published ? new Date().toISOString() : null,
      };

      if (editing) {
        await updateArticle.mutateAsync({ id: editing, ...payload });
        toast({ title: "Notícia atualizada!" });
      } else {
        await createArticle.mutateAsync(payload);
        toast({ title: "Notícia criada!" });
      }
      resetForm();
    } catch (err: any) {
      toast({ title: "Erro", description: err.message, variant: "destructive" });
    }
  };

  const handleEdit = (article: ArticleRow) => {
    setForm({
      title: article.title,
      subtitle: article.subtitle || "",
      content: article.content,
      category: article.category,
      image_url: article.image_url || "",
      author: article.author,
      published: article.published,
      featured: article.featured,
    });
    setEditing(article.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir esta notícia?")) return;
    try {
      await deleteArticle.mutateAsync(id);
      toast({ title: "Notícia excluída!" });
    } catch (err: any) {
      toast({ title: "Erro", description: err.message, variant: "destructive" });
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditing(null);
    setShowForm(false);
  };

  if (session === null) return null;

  const categoryLabels: Record<string, string> = {
    local: "Machado",
    regiao: "Região",
    minas_gerais: "Minas Gerais",
    brasil: "Brasil",
    mundo: "Mundo",
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Admin header */}
      <div className="metallic-gradient">
        <div className="container flex items-center justify-between py-4">
          <h1 className="text-xl font-serif font-bold text-primary-foreground">
            Painel — Diário Machadense
          </h1>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">
              Ver site
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">
              <LogOut size={16} className="mr-1" /> Sair
            </Button>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <Tabs defaultValue="articles">
          <TabsList className="mb-6">
            <TabsTrigger value="articles" className="font-body">Notícias</TabsTrigger>
            <TabsTrigger value="banners" className="font-body">Publicidade</TabsTrigger>
          </TabsList>

          <TabsContent value="articles">
            {/* Actions */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-serif font-bold">Notícias</h2>
              <Button onClick={() => { resetForm(); setShowForm(true); }}>
                <Plus size={16} className="mr-1" /> Nova Notícia
              </Button>
            </div>

            {/* Form */}
            {showForm && (
              <form onSubmit={handleSubmit} className="bg-card rounded-lg border border-border p-6 mb-8 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="font-body">Título *</Label>
                    <Input
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label className="font-body">Subtítulo</Label>
                    <Input
                      value={form.subtitle}
                      onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div>
                  <Label className="font-body">Conteúdo *</Label>
                  <Textarea
                    value={form.content}
                    onChange={(e) => setForm({ ...form, content: e.target.value })}
                    required
                    rows={8}
                    className="mt-1"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label className="font-body">Categoria</Label>
                    <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v as ArticleRow["category"] })}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="local">Machado</SelectItem>
                        <SelectItem value="regiao">Região</SelectItem>
                        <SelectItem value="minas_gerais">Minas Gerais</SelectItem>
                        <SelectItem value="brasil">Brasil</SelectItem>
                        <SelectItem value="mundo">Mundo</SelectItem>
                        <SelectItem value="esporte">Esporte</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="font-body">Autor</Label>
                    <Input
                      value={form.author}
                      onChange={(e) => setForm({ ...form, author: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label className="font-body">URL da Imagem</Label>
                    <Input
                      value={form.image_url}
                      onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                      placeholder="https://..."
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Switch checked={form.published} onCheckedChange={(v) => setForm({ ...form, published: v })} />
                    <Label className="font-body">Publicar</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch checked={form.featured} onCheckedChange={(v) => setForm({ ...form, featured: v })} />
                    <Label className="font-body">Destaque</Label>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button type="submit" disabled={createArticle.isPending || updateArticle.isPending}>
                    {editing ? "Atualizar" : "Criar"} Notícia
                  </Button>
                  <Button type="button" variant="outline" onClick={resetForm}>
                    Cancelar
                  </Button>
                </div>
              </form>
            )}

            {/* List */}
            {isLoading ? (
              <p className="text-muted-foreground font-body">Carregando...</p>
            ) : (
              <div className="bg-card rounded-lg border border-border overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body">Título</th>
                      <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body hidden md:table-cell">Categoria</th>
                      <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body hidden md:table-cell">Status</th>
                      <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {articles?.map((article) => (
                      <tr key={article.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3">
                          <p className="font-body font-semibold text-sm">{article.title}</p>
                          <p className="text-xs text-muted-foreground font-body">{article.author}</p>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          <span className="category-badge text-[10px]">{categoryLabels[article.category]}</span>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          <span className={`inline-flex items-center gap-1 text-xs font-body ${article.published ? "text-primary" : "text-muted-foreground"}`}>
                            {article.published ? <Eye size={14} /> : <EyeOff size={14} />}
                            {article.published ? "Publicado" : "Rascunho"}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button variant="ghost" size="sm" onClick={() => handleEdit(article)}>
                              <Pencil size={14} />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleDelete(article.id)} className="text-destructive hover:text-destructive">
                              <Trash2 size={14} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {(!articles || articles.length === 0) && (
                      <tr>
                        <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground font-body">
                          Nenhuma notícia cadastrada.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>

          <TabsContent value="banners">
            <BannerManager />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
