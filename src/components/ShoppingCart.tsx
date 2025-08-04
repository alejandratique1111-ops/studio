'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Minus,
  Plus,
  Trash2,
  X,
  ShoppingCart as ShoppingCartIcon,
} from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SuggestedProducts } from './SuggestedProducts';
import { formatPrice } from '@/lib/utils';

export function ShoppingCart() {
  const { cartItems, removeItem, updateQuantity, totalItems, totalPrice } =
    useCart();

  return (
    <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
      <SheetHeader className="px-6">
        <SheetTitle>Carrito de Compras ({totalItems})</SheetTitle>
      </SheetHeader>
      <Separator />
      {totalItems > 0 ? (
        <>
          <ScrollArea className="flex-1">
            <div className="flex flex-col gap-6 p-6 pr-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-start gap-4">
                  <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      ${formatPrice(item.price)}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-6 text-center">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground"
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
            <Separator />
            <SuggestedProducts />
          </ScrollArea>

          <SheetFooter className="bg-secondary/50 p-6">
            <div className="flex w-full flex-col gap-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Subtotal</span>
                <span>${formatPrice(totalPrice)}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Impuestos y envío calculados al finalizar la compra.
              </p>
              <SheetClose asChild>
                <Button asChild className="w-full">
                  <Link href="/invoice">Proceder al Pago</Link>
                </Button>
              </SheetClose>
            </div>
          </SheetFooter>
        </>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
          <div className="rounded-full border-4 border-dashed border-muted p-8">
            <ShoppingCartIcon className="h-16 w-16 text-muted" />
          </div>
          <h2 className="text-xl font-semibold">Tu carrito está vacío</h2>
          <p className="text-muted-foreground">
            ¡Agrega algunos productos para comenzar!
          </p>
        </div>
      )}
    </SheetContent>
  );
}
