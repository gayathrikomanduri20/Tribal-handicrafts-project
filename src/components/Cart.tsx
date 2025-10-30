import React from 'react';
import { CartItem } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Plus, Minus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

export function Cart({ items, onUpdateQuantity, onCheckout, onContinueShopping }: CartProps) {
  const subtotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 75 ? 0 : 9.99;
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <ShoppingBag className="w-24 h-24 text-amber-400 mx-auto mb-6" />
          <h1 className="text-3xl text-amber-900 mb-4">Your Cart is Empty</h1>
          <p className="text-amber-700 mb-8">
            Discover beautiful tribal handicrafts made by skilled artisans from around the world.
          </p>
          <Button 
            onClick={onContinueShopping}
            className="bg-amber-600 hover:bg-amber-700 text-white"
            size="lg"
          >
            Start Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button 
          variant="outline" 
          onClick={onContinueShopping}
          className="border-amber-300 text-amber-700"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Continue Shopping
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-amber-900">Shopping Cart ({items.length} items)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center space-x-4 pb-6 border-b border-amber-100 last:border-b-0">
                    {/* Product Image */}
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-amber-50 flex-shrink-0">
                      <ImageWithFallback
                        src={item.product.images?.[0] || "https://images.unsplash.com/photo-1716876995651-1ff85b65a6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBjcmFmdHMlMjBoYW5kbWFkZSUyMHBvdHRlcnl8ZW58MXx8fHwxNzU4NTMwODg4fDA&ixlib=rb-4.1.0&q=80&w=1080"}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-amber-900 truncate">{item.product.name}</h3>
                      <p className="text-amber-600 text-sm">by {item.product.artisan_name}</p>
                      <p className="text-amber-500 text-xs">{item.product.tribe} • {item.product.category}</p>
                      <p className="text-amber-900 mt-1">${item.product.price}</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        className="w-8 h-8 p-0 border-amber-300"
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      
                      <span className="w-8 text-center text-amber-900">{item.quantity}</span>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="w-8 h-8 p-0 border-amber-300"
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>

                    {/* Item Total & Remove */}
                    <div className="text-right">
                      <div className="text-amber-900 mb-2">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onUpdateQuantity(item.product.id, 0)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Special Offers */}
          <Card className="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-amber-900">Free Shipping Available!</h3>
                  <p className="text-amber-700 text-sm">
                    {subtotal >= 75 
                      ? "🎉 You qualify for free shipping!" 
                      : `Add $${(75 - subtotal).toFixed(2)} more for free shipping`
                    }
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle className="text-amber-900">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Summary Details */}
              <div className="space-y-2">
                <div className="flex justify-between text-amber-700">
                  <span>Subtotal ({items.length} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-amber-700">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                
                <div className="flex justify-between text-amber-700">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                
                <Separator className="bg-amber-200" />
                
                <div className="flex justify-between text-amber-900 text-lg">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Button 
                onClick={onCheckout}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                size="lg"
              >
                Proceed to Checkout
              </Button>

              {/* Impact Statement */}
              <div className="pt-4 border-t border-amber-200">
                <div className="text-center">
                  <h4 className="text-amber-900 mb-2">Your Impact</h4>
                  <p className="text-amber-700 text-sm">
                    Supporting {new Set(items.map(item => item.product.artisan_id)).size} artisan{new Set(items.map(item => item.product.artisan_id)).size > 1 ? 's' : ''} 
                    {' '}from {new Set(items.map(item => item.product.tribe)).size} tribal communit{new Set(items.map(item => item.product.tribe)).size > 1 ? 'ies' : 'y'}
                  </p>
                </div>
              </div>

              {/* Security & Trust */}
              <div className="pt-4 border-t border-amber-200">
                <div className="flex items-center justify-center space-x-4 text-xs text-amber-600">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Secure Checkout</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>30-Day Returns</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}