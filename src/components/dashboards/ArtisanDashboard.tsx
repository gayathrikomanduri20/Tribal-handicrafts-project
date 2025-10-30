import React, { useState, useEffect } from 'react';
import { User, Product } from '../../App';
import { supabase } from '../../utils/supabase/client';
import { projectId, publicAnonKey } from '../../utils/supabase/info';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Package, Plus, Eye, Edit, DollarSign, Clock, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ArtisanDashboardProps {
  user: User;
}

interface NewProduct {
  name: string;
  description: string;
  price: number;
  category: string;
  tribe: string;
  cultural_significance: string;
  materials: string[];
  images: string[];
}

// Supabase client is now imported from the singleton instance

export function ArtisanDashboard({ user }: ArtisanDashboardProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState<NewProduct>({
    name: '',
    description: '',
    price: 0,
    category: '',
    tribe: '',
    cultural_significance: '',
    materials: [],
    images: []
  });

  const categories = [
    'Pottery & Ceramics',
    'Textiles & Weaving',
    'Jewelry & Accessories',
    'Wood Carving',
    'Metalwork',
    'Leather Goods',
    'Basketry',
    'Stone Carving',
    'Traditional Clothing',
    'Ceremonial Items'
  ];

  useEffect(() => {
    fetchArtisanProducts();
  }, []);

  const fetchArtisanProducts = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-78fed5de/products`, {
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
        },
      });
      
      if (response.ok) {
        const allProducts = await response.json();
        // Filter products by current artisan
        const artisanProducts = allProducts.filter((p: Product) => p.artisan_id === user.id);
        setProducts(artisanProducts);
      }
    } catch (error) {
      console.error('Error fetching artisan products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-78fed5de/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify(newProduct),
      });

      if (response.ok) {
        const product = await response.json();
        setProducts(prev => [...prev, product]);
        setNewProduct({
          name: '',
          description: '',
          price: 0,
          category: '',
          tribe: '',
          cultural_significance: '',
          materials: [],
          images: []
        });
        setShowAddProduct(false);
        toast.success('Product submitted for cultural approval!');
      } else {
        toast.error('Failed to add product');
      }
    } catch (error) {
      console.error('Error adding product:', error);
      toast.error('Failed to add product');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending_approval':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'approved':
      case 'active':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending_approval':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const activeProducts = products.filter(p => p.status === 'active' || p.status === 'approved');
  const pendingProducts = products.filter(p => p.status === 'pending_approval');
  const totalRevenue = activeProducts.reduce((sum, p) => sum + p.price, 0); // Simplified calculation

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-amber-800">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl text-amber-900 mb-2">Artisan Dashboard</h1>
        <p className="text-amber-700">Welcome back, {user.name}. Manage your tribal crafts here.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="products">My Products</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm text-amber-700">Total Products</CardTitle>
                <Package className="h-4 w-4 text-amber-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-amber-900 mb-1">{products.length}</div>
                <p className="text-xs text-amber-600">{activeProducts.length} active</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm text-amber-700">Pending Approval</CardTitle>
                <Clock className="h-4 w-4 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-amber-900 mb-1">{pendingProducts.length}</div>
                <p className="text-xs text-amber-600">Awaiting cultural review</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm text-amber-700">Estimated Value</CardTitle>
                <DollarSign className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-amber-900 mb-1">${totalRevenue.toLocaleString()}</div>
                <p className="text-xs text-amber-600">Active products value</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-amber-900">Quick Actions</CardTitle>
              <CardDescription>Manage your artisan activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button 
                  className="bg-amber-600 hover:bg-amber-700 text-white"
                  onClick={() => {
                    setActiveTab('products');
                    setShowAddProduct(true);
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Product
                </Button>
                <Button 
                  variant="outline" 
                  className="border-amber-600 text-amber-700"
                  onClick={() => setActiveTab('products')}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View My Products
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Products */}
          <Card>
            <CardHeader>
              <CardTitle className="text-amber-900">Recent Products</CardTitle>
            </CardHeader>
            <CardContent>
              {products.length === 0 ? (
                <div className="text-center py-8">
                  <Package className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                  <p className="text-amber-600">No products yet. Add your first craft!</p>
                  <Button 
                    className="mt-4 bg-amber-600 hover:bg-amber-700 text-white"
                    onClick={() => {
                      setActiveTab('products');
                      setShowAddProduct(true);
                    }}
                  >
                    Add Product
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {products.slice(0, 3).map((product) => (
                    <div key={product.id} className="flex items-center justify-between p-4 border border-amber-200 rounded-lg">
                      <div>
                        <div className="text-amber-900">{product.name}</div>
                        <div className="text-sm text-amber-600">${product.price}</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(product.status)}>
                          {getStatusIcon(product.status)}
                          <span className="ml-1 capitalize">
                            {product.status.replace('_', ' ')}
                          </span>
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl text-amber-900">My Products</h2>
              <p className="text-amber-700">Manage your tribal craft listings</p>
            </div>
            <Button 
              className="bg-amber-600 hover:bg-amber-700 text-white"
              onClick={() => setShowAddProduct(!showAddProduct)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </div>

          {/* Add Product Form */}
          {showAddProduct && (
            <Card>
              <CardHeader>
                <CardTitle className="text-amber-900">Add New Product</CardTitle>
                <CardDescription>Submit your handcrafted item for cultural approval</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddProduct} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Product Name</Label>
                      <Input
                        id="name"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                        placeholder="e.g., Hand-woven Tribal Blanket"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="price">Price ($)</Label>
                      <Input
                        id="price"
                        type="number"
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({...newProduct, price: parseFloat(e.target.value)})}
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select value={newProduct.category} onValueChange={(value) => setNewProduct({...newProduct, category: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="tribe">Tribe/Community</Label>
                      <Input
                        id="tribe"
                        value={newProduct.tribe}
                        onChange={(e) => setNewProduct({...newProduct, tribe: e.target.value})}
                        placeholder="e.g., Navajo, Cherokee, Maasai"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                      placeholder="Describe your craft, its creation process, and unique features..."
                      rows={4}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cultural_significance">Cultural Significance</Label>
                    <Textarea
                      id="cultural_significance"
                      value={newProduct.cultural_significance}
                      onChange={(e) => setNewProduct({...newProduct, cultural_significance: e.target.value})}
                      placeholder="Explain the cultural meaning, traditions, and heritage behind this item..."
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="materials">Materials (comma-separated)</Label>
                    <Input
                      id="materials"
                      value={newProduct.materials.join(', ')}
                      onChange={(e) => setNewProduct({...newProduct, materials: e.target.value.split(',').map(m => m.trim())})}
                      placeholder="e.g., wool, cotton, silver, turquoise"
                    />
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button 
                      type="button" 
                      variant="outline"
                      onClick={() => setShowAddProduct(false)}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
                      Submit for Approval
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Products List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Card key={product.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-amber-900 text-lg">{product.name}</CardTitle>
                    <Badge className={getStatusColor(product.status)}>
                      {getStatusIcon(product.status)}
                      <span className="ml-1 capitalize">
                        {product.status.replace('_', ' ')}
                      </span>
                    </Badge>
                  </div>
                  <CardDescription>{product.category}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-amber-700 text-sm mb-4 line-clamp-3">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl text-amber-900">${product.price}</span>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="orders" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-amber-900">Orders</CardTitle>
              <CardDescription>Track orders for your products</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Package className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                <p className="text-amber-600">Order management coming soon...</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}