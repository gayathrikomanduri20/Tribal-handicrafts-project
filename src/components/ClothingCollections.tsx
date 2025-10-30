import React, { useState, useEffect } from 'react';
import { Product } from '../App';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Star, ArrowLeft, Filter, SortAsc } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface ClothingCollectionsProps {
  onViewProduct: (product: Product) => void;
  onBack: () => void;
}

export function ClothingCollections({ onViewProduct, onBack }: ClothingCollectionsProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('name');
  const [filterBy, setFilterBy] = useState('all');

  useEffect(() => {
    fetchClothingProducts();
  }, []);

  const fetchClothingProducts = async () => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-78fed5de/products`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
        },
      });
      
      if (response.ok) {
        const allProducts = await response.json();
        // Filter for clothing and textile related products
        const clothingProducts = allProducts.filter((product: Product) => 
          product.category.toLowerCase().includes('clothing') ||
          product.category.toLowerCase().includes('textile') ||
          product.category.toLowerCase().includes('fabric') ||
          product.category.toLowerCase().includes('apparel') ||
          product.name.toLowerCase().includes('clothing') ||
          product.name.toLowerCase().includes('textile') ||
          product.description.toLowerCase().includes('clothing') ||
          product.description.toLowerCase().includes('textile')
        );
        setProducts(clothingProducts);
      }
    } catch (error) {
      console.error('Error fetching clothing products:', error);
    } finally {
      setLoading(false);
    }
  };

  const sortedAndFilteredProducts = React.useMemo(() => {
    let filtered = [...products];

    // Apply filters
    if (filterBy !== 'all') {
      filtered = filtered.filter(product => 
        product.category.toLowerCase().includes(filterBy.toLowerCase())
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price_low':
          return a.price - b.price;
        case 'price_high':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'newest':
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        default:
          return 0;
      }
    });

    return filtered;
  }, [products, sortBy, filterBy]);

  const clothingCategories = [
    'Traditional Wear',
    'Tribal Textiles',
    'Handwoven Fabrics',
    'Ceremonial Clothing',
    'Accessories'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={onBack}
                className="text-amber-700 hover:text-amber-900 hover:bg-amber-50"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
              <div className="h-6 w-px bg-amber-300" />
              <div>
                <h1 className="text-3xl text-amber-900">Clothing Collections</h1>
                <p className="text-amber-700">Discover authentic tribal clothing and textiles</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Banner */}
      <section className="py-16 bg-gradient-to-r from-amber-100 via-orange-50 to-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl text-amber-900 mb-6">Traditional Clothing & Textiles</h2>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto">
            Each piece of clothing tells a story of heritage, crafted using traditional techniques 
            passed down through generations. Discover garments that celebrate cultural identity 
            and support tribal artisans.
          </p>
        </div>
      </section>

      {/* Filters and Sort */}
      <section className="py-6 bg-white border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-amber-600" />
                <span className="text-amber-700">Filter:</span>
                <Select value={filterBy} onValueChange={setFilterBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {clothingCategories.map((category) => (
                      <SelectItem key={category} value={category.toLowerCase()}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <SortAsc className="w-4 h-4 text-amber-600" />
              <span className="text-amber-700">Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name A-Z</SelectItem>
                  <SelectItem value="price_low">Price: Low to High</SelectItem>
                  <SelectItem value="price_high">Price: High to Low</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {[...Array(12)].map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <div className="aspect-square bg-gray-200 animate-pulse" />
                  <CardContent className="p-6">
                    <div className="h-4 bg-gray-200 rounded animate-pulse mb-2" />
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4 mb-2" />
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : sortedAndFilteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">👗</div>
              <h3 className="text-2xl text-amber-900 mb-4">No Clothing Items Found</h3>
              <p className="text-amber-700 mb-6">
                We're working on adding more clothing and textile products. Check back soon!
              </p>
              <Button
                onClick={onBack}
                className="bg-amber-600 hover:bg-amber-700 text-white"
              >
                Back to Home
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {sortedAndFilteredProducts.map((product) => (
                  <Card 
                    key={product.id} 
                    className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 border-amber-200 bg-white"
                    onClick={() => onViewProduct(product)}
                  >
                    <div className="aspect-square overflow-hidden relative">
                      <ImageWithFallback
                        src={product.images?.[0] || "https://images.unsplash.com/photo-1710559055621-451811ff73ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXRpdmUlMjB0ZXh0aWxlcyUyMHdlYXZpbmd8ZW58MXx8fHwxNzU4NTMwODkxfDA&ixlib=rb-4.1.0&q=80&w=1080"}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.status === 'pending_approval' && (
                        <Badge className="absolute top-2 left-2 bg-yellow-500 text-white">
                          Pending Review
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-amber-900 group-hover:text-orange-600 transition-colors line-clamp-1">
                          {product.name}
                        </h3>
                        <Badge variant="secondary" className="text-xs ml-2 flex-shrink-0">
                          {product.category}
                        </Badge>
                      </div>
                      <p className="text-amber-600 text-sm mb-2">by {product.artisan_name}</p>
                      <p className="text-amber-700 text-sm mb-3 line-clamp-2">{product.description}</p>
                      
                      {product.tribe && (
                        <p className="text-xs text-amber-600 mb-3">Tribe: {product.tribe}</p>
                      )}
                      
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

              <div className="text-center mt-12">
                <p className="text-amber-700 mb-4">
                  Showing {sortedAndFilteredProducts.length} clothing item{sortedAndFilteredProducts.length !== 1 ? 's' : ''}
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}