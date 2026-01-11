import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Edit, Trash2, ArrowLeft, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Category {
  id: string;
  slug: string;
  name_lt: string;
  name_en: string;
  name_ru: string;
  description_lt: string;
  description_en: string;
  description_ru: string;
  image: string;
  order: number;
}

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    slug: '',
    name_lt: '',
    name_en: '',
    name_ru: '',
    description_lt: '',
    description_en: '',
    description_ru: '',
    image: '',
    order: 0,
  });

  useEffect(() => {
    checkAuth();
    loadCategories();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/admin/login');
    }
  };

  const loadCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('order');

      if (error) throw error;
      setCategories(data || []);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Klaida",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingCategory) {
        const { error } = await supabase
          .from('categories')
          .update(formData)
          .eq('id', editingCategory.id);

        if (error) throw error;

        toast({
          title: "Kategorija atnaujinta",
          description: "Pakeitimai sėkmingai išsaugoti",
        });
      } else {
        const { error } = await supabase
          .from('categories')
          .insert([formData]);

        if (error) throw error;

        toast({
          title: "Kategorija sukurta",
          description: "Nauja kategorija sėkmingai pridėta",
        });
      }

      setDialogOpen(false);
      resetForm();
      loadCategories();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Klaida",
        description: error.message,
      });
    }
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setFormData({
      slug: category.slug,
      name_lt: category.name_lt,
      name_en: category.name_en,
      name_ru: category.name_ru,
      description_lt: category.description_lt,
      description_en: category.description_en,
      description_ru: category.description_ru,
      image: category.image,
      order: category.order,
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Ar tikrai norite ištrinti kategoriją "${name}"?`)) return;

    try {
      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Kategorija ištrinta",
        description: `"${name}" sėkmingai ištrinta`,
      });

      loadCategories();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Klaida",
        description: error.message,
      });
    }
  };

  const resetForm = () => {
    setEditingCategory(null);
    setFormData({
      slug: '',
      name_lt: '',
      name_en: '',
      name_ru: '',
      description_lt: '',
      description_en: '',
      description_ru: '',
      image: '',
      order: 0,
    });
  };

  const handleOpenDialog = () => {
    resetForm();
    setDialogOpen(true);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Kraunama...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => navigate('/admin/dashboard')}>
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <h1 className="text-2xl font-bold">Kategorijų valdymas</h1>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={handleOpenDialog}>
                  <Plus className="mr-2 h-4 w-4" />
                  Nauja kategorija
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingCategory ? 'Redaguoti kategoriją' : 'Nauja kategorija'}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="slug">Slug (URL)</Label>
                      <Input
                        id="slug"
                        value={formData.slug}
                        onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="order">Eilės nr.</Label>
                      <Input
                        id="order"
                        type="number"
                        value={formData.order}
                        onChange={(e) => setFormData(prev => ({ ...prev, order: parseInt(e.target.value) }))}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="image">Nuotraukos URL</Label>
                    <Input
                      id="image"
                      value={formData.image}
                      onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                    />
                  </div>

                  <Tabs defaultValue="lt" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="lt">Lietuvių</TabsTrigger>
                      <TabsTrigger value="en">English</TabsTrigger>
                      <TabsTrigger value="ru">Русский</TabsTrigger>
                    </TabsList>

                    <TabsContent value="lt" className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name_lt">Pavadinimas</Label>
                        <Input
                          id="name_lt"
                          value={formData.name_lt}
                          onChange={(e) => setFormData(prev => ({ ...prev, name_lt: e.target.value }))}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description_lt">Aprašymas</Label>
                        <Input
                          id="description_lt"
                          value={formData.description_lt}
                          onChange={(e) => setFormData(prev => ({ ...prev, description_lt: e.target.value }))}
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="en" className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name_en">Name</Label>
                        <Input
                          id="name_en"
                          value={formData.name_en}
                          onChange={(e) => setFormData(prev => ({ ...prev, name_en: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description_en">Description</Label>
                        <Input
                          id="description_en"
                          value={formData.description_en}
                          onChange={(e) => setFormData(prev => ({ ...prev, description_en: e.target.value }))}
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="ru" className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name_ru">Название</Label>
                        <Input
                          id="name_ru"
                          value={formData.name_ru}
                          onChange={(e) => setFormData(prev => ({ ...prev, name_ru: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description_ru">Описание</Label>
                        <Input
                          id="description_ru"
                          value={formData.description_ru}
                          onChange={(e) => setFormData(prev => ({ ...prev, description_ru: e.target.value }))}
                        />
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="flex gap-2 justify-end pt-4">
                    <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                      Atšaukti
                    </Button>
                    <Button type="submit">
                      <Save className="mr-2 h-4 w-4" />
                      Išsaugoti
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Visos kategorijos ({categories.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Eilė</TableHead>
                  <TableHead>Pavadinimas (LT)</TableHead>
                  <TableHead>Pavadinimas (EN)</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead className="text-right">Veiksmai</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categories.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell>{category.order}</TableCell>
                    <TableCell className="font-medium">{category.name_lt}</TableCell>
                    <TableCell>{category.name_en}</TableCell>
                    <TableCell className="text-muted-foreground">{category.slug}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(category)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(category.id, category.name_lt)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {categories.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                Dar nėra kategorijų
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
