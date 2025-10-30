import React, { useState, useEffect } from 'react';
import { Product } from '../App';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Star, Heart, Users, Award, Globe } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomepageProps {
  onViewProducts: () => void;
  onViewProduct: (product: Product) => void;
  onExploreCollection: () => void;
  onLearnOurStory: () => void;
}

export function Homepage({ onViewProducts, onViewProduct, onExploreCollection, onLearnOurStory }: HomepageProps) {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-78fed5de/products`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });
      
      if (response.ok) {
        const products = await response.json();
        setFeaturedProducts(products.slice(0, 6)); // Show first 6 products
      }
    } catch (error) {
      console.error('Error fetching featured products:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { icon: Users, label: 'Artisans Supported', value: '500+' },
    { icon: Award, label: 'Years of Heritage', value: '1000+' },
    { icon: Globe, label: 'Countries Reached', value: '25+' },
    { icon: Heart, label: 'Happy Customers', value: '10K+' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-100 via-orange-50 to-amber-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl lg:text-6xl text-amber-900 mb-6 leading-tight">
                Preserve <span className="text-orange-600">Heritage</span><br />
                Support <span className="text-orange-600">Artisans</span>
              </h1>
              <p className="text-xl text-amber-700 mb-8 leading-relaxed">
                Discover authentic tribal handicrafts made by skilled artisans. Each piece tells a story of cultural heritage, tradition, and craftsmanship passed down through generations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  onClick={onExploreCollection}
                  className="bg-orange-600 hover:bg-orange-700 text-white px-8"
                >
                  Explore Collection
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={onLearnOurStory}
                  className="border-amber-600 text-amber-700 hover:bg-amber-50"
                >
                  Learn Our Story
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="aspect-square rounded-lg overflow-hidden shadow-lg">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1716876995651-1ff85b65a6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBjcmFmdHMlMjBoYW5kbWFkZSUyMHBvdHRlcnl8ZW58MXx8fHwxNzU4NTMwODg4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Tribal pottery"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1715374033196-0ff662284a7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kY3JhZnRlZCUyMGpld2VscnklMjBiZWFkc3xlbnwxfHx8fDE3NTg1MzA4OTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Handcrafted jewelry"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1710559055621-451811ff73ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXRpdmUlMjB0ZXh0aWxlcyUyMHdlYXZpbmd8ZW58MXx8fHwxNzU4NTMwODkxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Native textiles"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square rounded-lg overflow-hidden shadow-lg">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1716876995651-1ff85b65a6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBjcmFmdHMlMjBoYW5kbWFkZSUyMHBvdHRlcnl8ZW58MXx8fHwxNzU4NTMwODg4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Tribal crafts"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-br from-amber-100 to-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-amber-700" />
                </div>
                <div className="text-3xl text-amber-900 mb-2">{stat.value}</div>
                <div className="text-amber-700">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-amber-900 mb-6">Featured Creations</h2>
            <p className="text-xl text-amber-700 max-w-3xl mx-auto">
              Discover our most celebrated pieces, each handcrafted with love and representing centuries of cultural tradition.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <div className="aspect-square bg-gray-200 animate-pulse" />
                  <CardContent className="p-6">
                    <div className="h-4 bg-gray-200 rounded animate-pulse mb-2" />
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <Card 
                  key={product.id} 
                  className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 border-amber-200"
                  onClick={() => onViewProduct(product)}
                >
                  <div className="aspect-square overflow-hidden">
                    <ImageWithFallback
                      src={product.images?.[0] || "https://images.unsplash.com/photo-1716876995651-1ff85b65a6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBjcmFmdHMlMjBoYW5kbWFkZSUyMHBvdHRlcnl8ZW58MXx8fHwxNzU4NTMwODg4fDA&ixlib=rb-4.1.0&q=80&w=1080"}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-amber-900 group-hover:text-orange-600 transition-colors">{product.name}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {product.category}
                      </Badge>
                    </div>
                    <p className="text-amber-600 text-sm mb-3">by {product.artisan_name}</p>
                    <p className="text-amber-700 text-sm mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl text-amber-900">${product.price}</span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm text-amber-700">4.8</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Button 
              size="lg" 
              onClick={onViewProducts}
              className="bg-amber-600 hover:bg-amber-700 text-white px-8"
            >
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl text-amber-900 mb-6">Our Mission</h2>
              <p className="text-lg text-amber-700 mb-6 leading-relaxed">
                We bridge the gap between traditional artisans and modern consumers, ensuring that ancient crafting techniques and cultural stories continue to thrive in today's world.
              </p>
              <p className="text-lg text-amber-700 mb-8 leading-relaxed">
                Every purchase directly supports tribal communities, preserves cultural heritage, and provides sustainable livelihoods for skilled craftspeople.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-amber-700">Fair trade practices and direct artisan support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-amber-700">Cultural authenticity verified by tribal consultants</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span className="text-amber-700">Sustainable and eco-friendly crafting methods</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1710559055621-451811ff73ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXRpdmUlMjB0ZXh0aWxlcyUyMHdlYXZpbmd8ZW58MXx8fHwxNzU4NTMwODkxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Artisan at work"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-lg shadow-lg border border-amber-200">
                <p className="text-2xl text-amber-900 mb-1">100%</p>
                <p className="text-amber-700 text-sm">Authentic Handmade</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}