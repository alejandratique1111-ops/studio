'use client';

import Link from 'next/link';
import { ShoppingCart, SprayCan } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { ShoppingCart as ShoppingCartSheet } from '@/components/ShoppingCart';
import {
  Sheet,
  SheetTrigger,
} from '@/components/ui/sheet';

export function Header() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 no-print">
      <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <div className="flex gap-6 md:gap-10">
          <Link href="/" className="flex items-center space-x-2">
            <SprayCan className="h-6 w-6 text-primary" />
            <span className="inline-block font-bold font-headline">CleanCart Express</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Iniciar Sesión</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Regístrate</Link>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="relative">
                  <ShoppingCart className="h-5 w-5" />
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                      {totalItems}
                    </span>
                  )}
                  <span className="sr-only">Abrir carrito de compras</span>
                </Button>
              </SheetTrigger>
              <ShoppingCartSheet />
            </Sheet>
          </nav>
        </div>
      </div>
    </header>
  );
}
