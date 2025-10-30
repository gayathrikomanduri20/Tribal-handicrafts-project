import React, { useState } from 'react';
import { Product } from '../App';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ArrowLeft, Star, Heart, ShoppingCart, Share2, Shield, Award, Globe, Info } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

interface ProductDetailsProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  onBack: () => void;
}

export function ProductDetails({ product, onAddToCart, onBack }: ProductDetailsProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorited, setIsFavorited] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    toast.success(`Added ${product.name} to cart!`);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out this authentic tribal craft: ${product.name}`,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const images = product.images?.length > 0 ? product.images : [
    "https://images.unsplash.com/photo-1716876995651-1ff85b65a6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBjcmFmdHMlMjBoYW5kbWFkZSUyMHBvdHRlcnl8ZW58MXx8fHwxNzU4NTMwODg4fDA&ixlib=rb-4.1.0&q=80&w=1080"
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Button 
        variant="outline" 
        onClick={onBack}
        className="mb-6 border-amber-300 text-amber-700"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Products
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="aspect-square rounded-lg overflow-hidden bg-white border border-amber-200">
            <ImageWithFallback
              src={images[selectedImageIndex]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thumbnail Gallery */}
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImageIndex === index 
                      ? 'border-amber-500' 
                      : 'border-amber-200 hover:border-amber-400'
                  }`}
                >
                  <ImageWithFallback
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h1 className="text-3xl text-amber-900 mb-2">{product.name}</h1>
                <div className="flex items-center space-x-4 text-amber-600">
                  <span>by {product.artisan_name}</span>
                  <span>•</span>
                  <span>{product.tribe}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsFavorited(!isFavorited)}
                  className={`border-amber-300 ${isFavorited ? 'bg-amber-50 text-red-600' : 'text-amber-700'}`}
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleShare}
                  className="border-amber-300 text-amber-700"
                >
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Price and Rating */}
            <div className="flex items-center justify-between mb-4">
              <div className="text-4xl text-amber-900">${product.price}</div>
              <div className="flex items-center space-x-1">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <span className="text-amber-700 ml-2">(4.8) • 24 reviews</span>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <Badge className="bg-green-100 text-green-800">
                <Shield className="w-3 h-3 mr-1" />
                Cultural Verified
              </Badge>
              <Badge className="bg-blue-100 text-blue-800">
                <Award className="w-3 h-3 mr-1" />
                Handmade
              </Badge>
              <Badge className="bg-purple-100 text-purple-800">
                <Globe className="w-3 h-3 mr-1" />
                Fair Trade
              </Badge>
              <Badge variant="secondary">{product.category}</Badge>
            </div>
          </div>

          {/* Add to Cart */}
          <Card className="border-amber-200">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-2">
                  <label htmlFor="quantity" className="text-amber-900">Quantity:</label>
                  <select
                    id="quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value))}
                    className="border border-amber-200 rounded px-3 py-1 text-amber-900"
                  >
                    {[1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <Button 
                onClick={handleAddToCart}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                size="lg"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart - ${(product.price * quantity).toFixed(2)}
              </Button>
              
              <p className="text-center text-amber-600 text-sm mt-3">
                Free shipping on orders over $75
              </p>
            </CardContent>
          </Card>

          {/* Quick Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-amber-50 rounded-lg border border-amber-200">
              <div className="text-2xl text-amber-900 mb-1">5-7</div>
              <div className="text-amber-700 text-sm">Business Days</div>
            </div>
            <div className="text-center p-4 bg-amber-50 rounded-lg border border-amber-200">
              <div className="text-2xl text-amber-900 mb-1">30</div>
              <div className="text-amber-700 text-sm">Day Returns</div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-16">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="cultural">Cultural Significance</TabsTrigger>
            <TabsTrigger value="materials">Materials & Care</TabsTrigger>
            <TabsTrigger value="artisan">Meet the Artisan</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-amber-900">Product Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-amber-700 leading-relaxed mb-4">
                  {product.description}
                </p>
                <p className="text-amber-600 text-sm">
                  This authentic piece represents hours of dedicated craftsmanship using traditional 
                  techniques passed down through generations. Each item is unique and may have slight 
                  variations that add to its handmade character.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="cultural" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-amber-900">Cultural Significance</CardTitle>
                <CardDescription>
                  Learn about the heritage and traditions behind this craft
                </CardDescription>
              </CardHeader>
              <CardContent>
                {product.cultural_significance ? (
                  <p className="text-amber-700 leading-relaxed mb-4">
                    {product.cultural_significance}
                  </p>
                ) : (
                  <p className="text-amber-700 leading-relaxed mb-4">
                    This beautiful piece represents the rich cultural heritage of the {product.tribe} people. 
                    Created using traditional methods and designs that have been preserved for generations, 
                    it embodies the artistic traditions and spiritual connections of its makers.
                  </p>
                )}
                
                <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                  <div className="flex items-center space-x-2 mb-2">
                    <Info className="w-4 h-4 text-amber-600" />
                    <span className="text-amber-900">Cultural Verification</span>
                  </div>
                  <p className="text-amber-700 text-sm">
                    This product has been reviewed and approved by cultural consultants to ensure 
                    authentic representation and respectful cultural sharing.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="materials" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-amber-900">Materials & Care Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-amber-900 mb-2">Materials Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.materials && product.materials.length > 0 ? (
                        product.materials.map((material, index) => (
                          <Badge key={index} variant="secondary">
                            {material}
                          </Badge>
                        ))
                      ) : (
                        <p className="text-amber-600">Traditional natural materials</p>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-amber-900 mb-2">Care Instructions:</h4>
                    <ul className="text-amber-700 text-sm space-y-1">
                      <li>• Handle with care to preserve craftsmanship</li>
                      <li>• Clean gently with soft, dry cloth</li>
                      <li>• Avoid exposure to excessive moisture</li>
                      <li>• Store in a safe, dry place when not displayed</li>
                      <li>• Each piece is unique and may show natural variations</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="artisan" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-amber-900">Meet the Artisan</CardTitle>
                <CardDescription>Learn about the craftsperson behind this creation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-200 to-orange-200 rounded-full flex items-center justify-center">
                      <span className="text-2xl text-amber-800">
                        {product.artisan_name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl text-amber-900">{product.artisan_name}</h3>
                      <p className="text-amber-600">{product.tribe} Artisan</p>
                    </div>
                  </div>
                  
                  <p className="text-amber-700 leading-relaxed">
                    {product.artisan_name} is a skilled artisan from the {product.tribe} community, 
                    continuing the traditional crafting methods learned from their elders. With years 
                    of experience in creating authentic {product.category.toLowerCase()}, they bring 
                    both cultural knowledge and artistic skill to every piece they create.
                  </p>
                  
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg border border-amber-200">
                    <p className="text-amber-800 text-sm">
                      <strong>Your purchase directly supports:</strong> Traditional craft preservation, 
                      fair compensation for artisan labor, and the economic sustainability of tribal communities.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}