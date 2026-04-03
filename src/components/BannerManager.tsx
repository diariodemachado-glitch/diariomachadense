import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAllBanners, useCreateBanner, useUpdateBanner, useDeleteBanner, type Banner } from "@/hooks/useBanners";
import { Plus, Pencil, Trash2, Image } from "lucide-react";

const emptyBannerForm = {
  name: "",
  image_url: "",
  link_url: "",
  position: "top" as "top" | "inline",
  active: true,
};

const BannerManager = () => {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState(emptyBannerForm);

  const { toast } = useToast();
  const { data: banners, isLoading } = useAllBanners();
  const createBanner = useCreateBanner();
  const updateBanner = useUpdateBanner();
  const deleteBanner = useDeleteBanner();

  const resetForm = () => {
    setForm(emptyBannerForm);
    setEditing(null);
    setShowForm(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        name: form.name,
        image_url: form.image_url,
        link_url: form.link_url || null,
        position: form.position,
        active: form.active,
      };

      if (editing) {
        await updateBanner.mutateAsync({ id: editing, ...payload });
        toast({ title: "Banner atualizado!" });
      } else {
        await createBanner.mutateAsync(payload);
        toast({ title: "Banner criado!" });
      }
      resetForm();
    } catch (err: any) {
      toast({ title: "Erro", description: err.message, variant: "destructive" });
    }
  };

  const handleEdit = (banner: Banner) => {
    setForm({
      name: banner.name,
      image_url: banner.image_url,
      link_url: banner.link_url || "",
      position: banner.position,
      active: banner.active,
    });
    setEditing(banner.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este banner?")) return;
    try {
      await deleteBanner.mutateAsync(id);
      toast({ title: "Banner excluído!" });
    } catch (err: any) {
      toast({ title: "Erro", description: err.message, variant: "destructive" });
    }
  };

  const positionLabel = (pos: string) => pos === "top" ? "Topo (728×90)" : "Entre notícias (336×280)";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-serif font-bold flex items-center gap-2">
          <Image size={20} /> Publicidade
        </h2>
        <Button onClick={() => { resetForm(); setShowForm(true); }}>
          <Plus size={16} className="mr-1" /> Novo Banner
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-card rounded-lg border border-border p-6 mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="font-body">Nome *</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                placeholder="Ex: Banner principal"
                className="mt-1"
              />
            </div>
            <div>
              <Label className="font-body">Posição *</Label>
              <Select value={form.position} onValueChange={(v) => setForm({ ...form, position: v as "top" | "inline" })}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="top">Topo (728×90)</SelectItem>
                  <SelectItem value="inline">Entre notícias (336×280)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label className="font-body">URL da Imagem *</Label>
            <Input
              value={form.image_url}
              onChange={(e) => setForm({ ...form, image_url: e.target.value })}
              required
              placeholder="https://..."
              className="mt-1"
            />
          </div>

          <div>
            <Label className="font-body">URL de destino (link ao clicar)</Label>
            <Input
              value={form.link_url}
              onChange={(e) => setForm({ ...form, link_url: e.target.value })}
              placeholder="https://..."
              className="mt-1"
            />
          </div>

          {form.image_url && (
            <div>
              <Label className="font-body text-xs text-muted-foreground">Pré-visualização</Label>
              <img
                src={form.image_url}
                alt="Preview"
                className="mt-1 max-h-24 rounded border border-border object-contain"
              />
            </div>
          )}

          <div className="flex items-center gap-2">
            <Switch checked={form.active} onCheckedChange={(v) => setForm({ ...form, active: v })} />
            <Label className="font-body">Ativo</Label>
          </div>

          <div className="flex gap-3">
            <Button type="submit" disabled={createBanner.isPending || updateBanner.isPending}>
              {editing ? "Atualizar" : "Criar"} Banner
            </Button>
            <Button type="button" variant="outline" onClick={resetForm}>
              Cancelar
            </Button>
          </div>
        </form>
      )}

      {isLoading ? (
        <p className="text-muted-foreground font-body">Carregando...</p>
      ) : (
        <div className="bg-card rounded-lg border border-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body">Banner</th>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body hidden md:table-cell">Posição</th>
                <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body hidden md:table-cell">Status</th>
                <th className="text-right px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body">Ações</th>
              </tr>
            </thead>
            <tbody>
              {banners?.map((banner) => (
                <tr key={banner.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={banner.image_url} alt={banner.name} className="h-10 w-16 rounded object-cover border border-border" />
                      <p className="font-body font-semibold text-sm">{banner.name}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="text-xs font-body">{positionLabel(banner.position)}</span>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className={`text-xs font-body ${banner.active ? "text-primary" : "text-muted-foreground"}`}>
                      {banner.active ? "Ativo" : "Inativo"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(banner)}>
                        <Pencil size={14} />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(banner.id)} className="text-destructive hover:text-destructive">
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {(!banners || banners.length === 0) && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground font-body">
                    Nenhum banner cadastrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BannerManager;
