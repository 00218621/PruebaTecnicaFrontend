import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { Product } from '@/api/products';

interface Props {
  initialData?: Product | null;
  onSubmit: (data: Omit<Product, 'id'>) => void;
}

export function ProductForm({ initialData, onSubmit }: Props) {
  const [form, setForm] = useState({
    name: initialData?.name || '',
    price: initialData?.price || 0,
    category: initialData?.category || '',
    description: initialData?.description || '',
    image: initialData?.image || '',
  });

  return (
    <div className="space-y-4">
      <div>
        <Label>Name</Label>
        <Input
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />
      </div>

      <div>
        <Label>Price</Label>
        <Input
          type="number"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: Number(e.target.value) })
          }
        />
      </div>

      <div>
        <Label>Category</Label>
        <Input
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        />
      </div>

      <div>
        <Label>Description</Label>
        <Textarea
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />
      </div>

      <Button onClick={() => onSubmit(form)}>
        Save
      </Button>
    </div>
  );
}
