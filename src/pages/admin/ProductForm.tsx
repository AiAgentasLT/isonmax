import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ProductFormData {
  slug: string;
  name_lt: string;
  name_en: string;
  name_ru: string;
  excerpt_lt: string;
  excerpt_en: string;
  excerpt_ru: string;
  description_lt: string;
  description_en: string;
  description_ru: string;
  image: string;
  features_lt: string;
  features_en: string;
  features_ru: string;
}

export default function ProductForm() {
  const { id } = useParams();
  const isEditing = !!id;
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<ProductFormData>({
    slug: '',
    name_lt: '',
    name_en: '',
    name_ru: '',
    excerpt_lt: '',
    excerpt_en: '',
    excerpt_ru: '',
    description_lt: '',
    description_en: '',
    description_ru: '',
    image: '',
    features_lt: '',
    features_en: '',
    features_ru: '',
  });

  useEffect(() => {
    if (isEditing) {
      loadProduct();
    }
  }, [id]);

  const loadProduct = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;

      setFormData({
        slug: data.slug || '',
        name_lt: data.name_lt || '',
        name_en: data.name_en || '',
        name_ru: data.name_ru || '',
        excerpt_lt: data.excerpt_lt || '',
        excerpt_en: data.excerpt_en || '',
        excerpt_ru: data.excerpt_ru || '',
        description_lt: data.description_lt || '',
        description_en: data.description_en || '',
        description_ru: data.description_ru || '',
        image: data.image || '',
        features_lt: Array.isArray(data.features_lt) ? data.features_lt.join('\n') : '',
        features_en: Array.isArray(data.features_en) ? data.features_en.join('\n') : '',
        features_ru: Array.isArray(data.features_ru) ? data.features_ru.join('\n') : '',
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Klaida",
        description: error.message,
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const productData = {
        slug: formData.slug,
        name_lt: formData.name_lt,
        name_en: formData.name_en,
        name_ru: formData.name_ru,
        excerpt_lt: formData.excerpt_lt,
        excerpt_en: formData.excerpt_en,
        excerpt_ru: formData.excerpt_ru,
        description_lt: formData.description_lt,
        description_en: formData.description_en,
        description_ru: formData.description_ru,
        image: formData.image,
        features_lt: formData.features_lt.split('\n').filter(f => f.trim()),
        features_en: formData.features_en.split('\n').filter(f => f.trim()),
        features_ru: formData.features_ru.split('\n').filter(f => f.trim()),
      };

      if (isEditing) {
        const { error } = await supabase
          .from('products')
          .update(productData)
          .eq('id', id);

        if (error) throw error;

        toast({
          title: "Produktas atnaujintas",
          description: "Pakeitimai sėkmingai išsaugoti",
        });
      } else {
        const { error } = await supabase
          .from('products')
          .insert([productData]);

        if (error) throw error;

        toast({
          title: "Produktas sukurtas",
          description: "Naujas produktas sėkmingai pridėtas",
        });
      }

      navigate('/admin/products');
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

  const updateField = (field: keyof ProductFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/admin/products')}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-2xl font-bold">
              {isEditing ? 'Redaguoti produktą' : 'Naujas produktas'}
            </h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Produkto informacija</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="slug">Slug (URL)</Label>
                  <Input
                    id="slug"
                    value={formData.slug}
                    onChange={(e) => updateField('slug', e.target.value)}
                    placeholder="pvz: universalus-kausas"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="image">Nuotraukos URL</Label>
                  <Input
                    id="image"
                    value={formData.image}
                    onChange={(e) => updateField('image', e.target.value)}
                    placeholder="/images/products/..."
                  />
                </div>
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
                      onChange={(e) => updateField('name_lt', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="excerpt_lt">Trumpas aprašymas</Label>
                    <Textarea
                      id="excerpt_lt"
                      value={formData.excerpt_lt}
                      onChange={(e) => updateField('excerpt_lt', e.target.value)}
                      rows={2}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description_lt">Pilnas aprašymas</Label>
                    <Textarea
                      id="description_lt"
                      value={formData.description_lt}
                      onChange={(e) => updateField('description_lt', e.target.value)}
                      rows={5}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="features_lt">Savybės (kiekviena naujoje eilutėje)</Label>
                    <Textarea
                      id="features_lt"
                      value={formData.features_lt}
                      onChange={(e) => updateField('features_lt', e.target.value)}
                      rows={5}
                      placeholder="Savybė 1&#10;Savybė 2&#10;Savybė 3"
                    />
                  </div>
                </TabsContent>

                <TabsContent value="en" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name_en">Name</Label>
                    <Input
                      id="name_en"
                      value={formData.name_en}
                      onChange={(e) => updateField('name_en', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="excerpt_en">Excerpt</Label>
                    <Textarea
                      id="excerpt_en"
                      value={formData.excerpt_en}
                      onChange={(e) => updateField('excerpt_en', e.target.value)}
                      rows={2}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description_en">Description</Label>
                    <Textarea
                      id="description_en"
                      value={formData.description_en}
                      onChange={(e) => updateField('description_en', e.target.value)}
                      rows={5}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="features_en">Features (one per line)</Label>
                    <Textarea
                      id="features_en"
                      value={formData.features_en}
                      onChange={(e) => updateField('features_en', e.target.value)}
                      rows={5}
                      placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
                    />
                  </div>
                </TabsContent>

                <TabsContent value="ru" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name_ru">Название</Label>
                    <Input
                      id="name_ru"
                      value={formData.name_ru}
                      onChange={(e) => updateField('name_ru', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="excerpt_ru">Краткое описание</Label>
                    <Textarea
                      id="excerpt_ru"
                      value={formData.excerpt_ru}
                      onChange={(e) => updateField('excerpt_ru', e.target.value)}
                      rows={2}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description_ru">Полное описание</Label>
                    <Textarea
                      id="description_ru"
                      value={formData.description_ru}
                      onChange={(e) => updateField('description_ru', e.target.value)}
                      rows={5}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="features_ru">Характеристики (по одной на строку)</Label>
                    <Textarea
                      id="features_ru"
                      value={formData.features_ru}
                      onChange={(e) => updateField('features_ru', e.target.value)}
                      rows={5}
                      placeholder="Характеристика 1&#10;Характеристика 2&#10;Характеристика 3"
                    />
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex gap-4 justify-end pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/admin/products')}
                >
                  Atšaukti
                </Button>
                <Button type="submit" disabled={loading}>
                  <Save className="mr-2 h-4 w-4" />
                  {loading ? 'Saugoma...' : 'Išsaugoti'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
}
