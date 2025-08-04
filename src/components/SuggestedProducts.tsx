'use client';
import { useEffect, useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { suggestComplementaryProducts } from '@/ai/flows/suggest-complementary-products';
import type { SuggestComplementaryProductsOutput } from '@/ai/flows/suggest-complementary-products';
import { Button } from './ui/button';
import { Skeleton } from './ui/skeleton';
import { PlusCircle, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { products } from '@/lib/products';

export function SuggestedProducts() {
  const { cartItems, addItem } = useCart();
  const [suggestions, setSuggestions] = useState<SuggestComplementaryProductsOutput['suggestions']>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (cartItems.length > 0) {
      setIsLoading(true);
      const cartData = cartItems.map((item) => ({
        name: item.name,
        description: item.description,
      }));

      suggestComplementaryProducts({ cartItems: cartData })
        .then((res) => {
          setSuggestions(res.suggestions);
        })
        .catch(console.error)
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setSuggestions([]);
    }
  }, [cartItems]);

  const handleAddSuggestion = (name: string) => {
    // This is a simplified lookup. In a real app, you'd use product IDs.
    const productToAdd = products.find(p => p.name.toLowerCase().includes(name.toLowerCase())) || products.find(p => name.toLowerCase().includes(p.name.toLowerCase()));
    
    if (productToAdd) {
      addItem(productToAdd);
      toast({
        title: '¡Agregado al carrito!',
        description: `${productToAdd.name} fue agregado a tu carrito.`,
      });
    } else {
      toast({
        variant: 'destructive',
        title: '¡Oops!',
        description: `No se pudo encontrar "${name}" en nuestro catálogo de productos.`,
      });
    }
  };

  if (cartItems.length === 0) return null;

  return (
    <div className="p-6">
      <h4 className="font-semibold text-md mb-4 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-primary" />
        También te podría gustar
      </h4>
      <div className="flex flex-col gap-4">
        {isLoading && Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4">
            <Skeleton className="h-12 w-12 rounded-md" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
        ))}
        {!isLoading && suggestions.length === 0 && (
          <p className="text-sm text-muted-foreground">No hay sugerencias por ahora. ¡Sigue comprando!</p>
        )}
        {!isLoading && suggestions.map((suggestion, index) => (
          <div key={index} className="flex items-start gap-4">
            <div className="flex-1">
              <h5 className="font-semibold text-sm">{suggestion.name}</h5>
              <p className="text-xs text-muted-foreground">{suggestion.description}</p>
            </div>
            <Button size="sm" variant="ghost" className="text-primary hover:text-primary" onClick={() => handleAddSuggestion(suggestion.name)}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Agregar
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
