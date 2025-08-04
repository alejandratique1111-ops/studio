'use client';

import { useCart } from '@/contexts/CartContext';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableFooter } from './ui/table';
import { Printer, SprayCan } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { formatPrice } from '@/lib/utils';

const IVA_RATE = 0.19; // 19%

export function Invoice() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const [isClient, setIsClient] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [purchaseDate, setPurchaseDate] = useState('');

  const [buyerName, setBuyerName] = useState('John Doe');
  const [buyerEmail, setBuyerEmail] = useState('john.doe@example.com');
  const [buyerPhone, setBuyerPhone] = useState('555-123-4567');

  useEffect(() => {
    setIsClient(true);
    setInvoiceNumber(`INV-${new Date().getTime().toString().slice(-6)}`);
    setPurchaseDate(new Date().toLocaleDateString('es-ES'));
  }, []);

  const subtotal = totalPrice;
  const ivaAmount = subtotal * IVA_RATE;
  const total = subtotal + ivaAmount;

  const handlePrint = () => {
    window.print();
  };

  const handleFinalizePurchase = () => {
    // In a real app, this would save the invoice to Firestore
    handlePrint();
    clearCart(); // Optional: clear cart after printing
  }

  if (!isClient) {
    return null; // or a loading skeleton
  }

  if (cartItems.length === 0) {
      return (
          <div className="text-center py-20">
              <h2 className="text-2xl font-bold">Tu Carrito está Vacío</h2>
              <p className="text-muted-foreground">No hay nada para crear una factura.</p>
          </div>
      )
  }

  return (
    <>
      <div className="flex justify-end gap-2 mb-4 no-print">
        <Button onClick={handleFinalizePurchase}>
          <Printer className="mr-2 h-4 w-4" />
          Finalizar e Imprimir Factura
        </Button>
      </div>
      <Card className="print-container">
        <CardHeader className="grid grid-cols-2 gap-4 bg-muted/50 p-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <SprayCan className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold font-headline">CleanCart Express</h1>
            </div>
            <p className="text-sm text-muted-foreground">
              123 Clean Street, Suite 100<br/>
              Sparkling City, SC 12345<br/>
              NIT: 900.123.456-7<br/>
              Teléfono: (555) 555-5555
            </p>
          </div>
          <div className="text-right">
            <CardTitle className="text-3xl mb-1">Factura</CardTitle>
            <p className="text-sm"><strong>Factura #:</strong> {invoiceNumber}</p>
            <p className="text-sm"><strong>Fecha:</strong> {purchaseDate}</p>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-2">Facturar a:</h3>
              <div className="space-y-2 text-sm">
                <div className="no-print flex items-center gap-2">
                  <Label htmlFor="buyerName" className="w-16">Nombre:</Label>
                  <Input id="buyerName" value={buyerName} onChange={e => setBuyerName(e.target.value)} />
                </div>
                 <div className="no-print flex items-center gap-2">
                  <Label htmlFor="buyerEmail" className="w-16">Email:</Label>
                  <Input id="buyerEmail" type="email" value={buyerEmail} onChange={e => setBuyerEmail(e.target.value)} />
                </div>
                 <div className="no-print flex items-center gap-2">
                  <Label htmlFor="buyerPhone" className="w-16">Teléfono:</Label>
                  <Input id="buyerPhone" value={buyerPhone} onChange={e => setBuyerPhone(e.target.value)} />
                </div>
                <div className="space-y-1 print-only">
                    <p>{buyerName}</p>
                    <p>{buyerEmail}</p>
                    <p>{buyerPhone}</p>
                </div>
              </div>
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/2">Producto</TableHead>
                <TableHead className="text-center">Cantidad</TableHead>
                <TableHead className="text-right">Precio Unitario</TableHead>
                <TableHead className="text-right">Subtotal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cartItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell className="text-center">{item.quantity}</TableCell>
                  <TableCell className="text-right">${formatPrice(item.price)}</TableCell>
                  <TableCell className="text-right">${formatPrice(item.price * item.quantity)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
                <TableRow>
                    <TableCell colSpan={3} className="text-right font-medium">Subtotal</TableCell>
                    <TableCell className="text-right font-medium">${formatPrice(subtotal)}</TableCell>
                </TableRow>
                <TableRow>
                    <TableCell colSpan={3} className="text-right">IVA ({(IVA_RATE * 100).toFixed(0)}%)</TableCell>
                    <TableCell className="text-right">${formatPrice(ivaAmount)}</TableCell>
                </TableRow>
                <TableRow className="text-lg font-bold bg-muted/50">
                    <TableCell colSpan={3} className="text-right">Total a Pagar</TableCell>
                    <TableCell className="text-right">${formatPrice(total)}</TableCell>
                </TableRow>
            </TableFooter>
          </Table>
          <Separator className="my-6" />
          <div className="text-center text-xs text-muted-foreground">
            ¡Gracias por su compra!
          </div>
        </CardContent>
      </Card>
    </>
  );
}
