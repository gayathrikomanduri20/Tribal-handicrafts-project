import React, { useState, useEffect } from 'react';
import { User, Product } from '../../App';
import { supabase } from '../../utils/supabase/client';
import { projectId, publicAnonKey } from '../../utils/supabase/info';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { CheckCircle, XCircle, Clock, Eye, AlertTriangle, Shield, BookOpen } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CulturalConsultantDashboardProps {
  user: User;
}

// Supabase client is now imported from the singleton instance

export function CulturalConsultantDashboard({ user }: CulturalConsultantDashboardProps) {
  const [pendingProducts, setPendingProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [reviewNotes, setReviewNotes] = useState('');
  const [reviewing, setReviewing] = useState(false);

  useEffect(() => {
    fetchPendingContent();
  }, []);

  const fetchPendingContent = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-78fed5de/content/pending`, {
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
        },
      });
      
      if (response.ok) {
        const products = await response.json();
        setPendingProducts(products);
      }
    } catch (error) {
      console.error('Error fetching pending content:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveProduct = async (productId: string, status: 'approved' | 'rejected') => {
    setReviewing(true);
    
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-78fed5de/products/${productId}/approve`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ 
          status: status === 'approved' ? 'active' : 'rejected',
          review_notes: reviewNotes 
        }),
      });

      if (response.ok) {
        // Remove from pending list
        setPendingProducts(prev => prev.filter(p => p.id !== productId));
        setSelectedProduct(null);
        setReviewNotes('');
        toast.success(`Product ${status} successfully!`);
      } else {
        toast.error(`Failed to ${status === 'approved' ? 'approve' : 'reject'} product`);
      }
    } catch (error) {
      console.error('Error updating product status:', error);
      toast.error(`Failed to ${status === 'approved' ? 'approve' : 'reject'} product`);
    } finally {
      setReviewing(false);
    }
  };

  const culturalGuidelines = [
    {
      title: "Authenticity Verification",
      description: "Ensure products represent genuine tribal traditions and craftsmanship techniques.",
      icon: Shield
    },
    {
      title: "Cultural Sensitivity",
      description: "Review for appropriate representation without exploitation of sacred or ceremonial items.",
      icon: BookOpen
    },
    {
      title: "Heritage Accuracy",
      description: "Verify historical and cultural claims made about the product's significance.",
      icon: CheckCircle
    },
    {
      title: "Artisan Credentials",
      description: "Confirm the artisan's connection to the claimed tribal community.",
      icon: Eye
    }
  ];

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
        <h1 className="text-3xl text-amber-900 mb-2">Cultural Consultant Dashboard</h1>
        <p className="text-amber-700">Preserve cultural integrity and authenticity, {user.name}.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="pending">Pending Review</TabsTrigger>
          <TabsTrigger value="guidelines">Guidelines</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm text-amber-700">Pending Reviews</CardTitle>
                <Clock className="h-4 w-4 text-yellow-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-amber-900 mb-1">{pendingProducts.length}</div>
                <p className="text-xs text-amber-600">Products awaiting approval</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm text-amber-700">Reviews Today</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-amber-900 mb-1">0</div>
                <p className="text-xs text-amber-600">Completed today</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm text-amber-700">Cultural Impact</CardTitle>
                <Shield className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-amber-900 mb-1">High</div>
                <p className="text-xs text-amber-600">Heritage protection</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-amber-900">Quick Actions</CardTitle>
              <CardDescription>Your cultural consultation activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button 
                  className="bg-amber-600 hover:bg-amber-700 text-white"
                  onClick={() => setActiveTab('pending')}
                  disabled={pendingProducts.length === 0}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Review Products ({pendingProducts.length})
                </Button>
                <Button 
                  variant="outline" 
                  className="border-amber-600 text-amber-700"
                  onClick={() => setActiveTab('guidelines')}
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  View Guidelines
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Priority Items */}
          {pendingProducts.length > 0 && (
            <Card className="border-orange-200 bg-orange-50">
              <CardHeader>
                <CardTitle className="text-orange-800 flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  Priority Reviews
                </CardTitle>
                <CardDescription>Products requiring immediate cultural review</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {pendingProducts.slice(0, 3).map((product) => (
                    <div key={product.id} className="flex items-center justify-between p-3 bg-white rounded-lg border border-orange-200">
                      <div>
                        <div className="text-amber-900">{product.name}</div>
                        <div className="text-sm text-amber-600">
                          by {product.artisan_name} • {product.tribe}
                        </div>
                      </div>
                      <Button 
                        size="sm"
                        onClick={() => {
                          setSelectedProduct(product);
                          setActiveTab('pending');
                        }}
                        className="bg-orange-600 hover:bg-orange-700 text-white"
                      >
                        Review
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* No Pending Items */}
          {pendingProducts.length === 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-amber-900">All Caught Up!</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <p className="text-amber-600 mb-4">
                    No products currently pending cultural review.
                  </p>
                  <p className="text-amber-500 text-sm">
                    Thank you for maintaining the cultural integrity of our platform!
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="pending" className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl text-amber-900">Pending Reviews</h2>
              <p className="text-amber-700">Products awaiting cultural approval</p>
            </div>
            <Badge variant="secondary">
              {pendingProducts.length} pending
            </Badge>
          </div>

          {pendingProducts.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl text-amber-900 mb-2">All reviews complete!</h3>
                <p className="text-amber-600">No products currently require cultural review.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {pendingProducts.map((product) => (
                <Card key={product.id} className="border-yellow-200">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-amber-900">{product.name}</CardTitle>
                        <CardDescription>
                          by {product.artisan_name} • {product.tribe}
                        </CardDescription>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">
                        <Clock className="w-3 h-3 mr-1" />
                        Pending
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Product Image */}
                    {product.images?.[0] && (
                      <div className="aspect-video rounded-lg overflow-hidden">
                        <ImageWithFallback
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    {/* Product Details */}
                    <div className="space-y-2">
                      <div>
                        <Label className="text-amber-900">Category</Label>
                        <p className="text-amber-700 text-sm">{product.category}</p>
                      </div>
                      
                      <div>
                        <Label className="text-amber-900">Description</Label>
                        <p className="text-amber-700 text-sm">{product.description}</p>
                      </div>

                      {product.cultural_significance && (
                        <div>
                          <Label className="text-amber-900">Cultural Significance</Label>
                          <p className="text-amber-700 text-sm">{product.cultural_significance}</p>
                        </div>
                      )}

                      <div>
                        <Label className="text-amber-900">Materials</Label>
                        <p className="text-amber-700 text-sm">
                          {product.materials?.join(', ') || 'Not specified'}
                        </p>
                      </div>

                      <div>
                        <Label className="text-amber-900">Price</Label>
                        <p className="text-amber-700 text-sm">${product.price}</p>
                      </div>
                    </div>

                    {/* Review Actions */}
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                          onClick={() => setSelectedProduct(product)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Review This Product
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle className="text-amber-900">Cultural Review</DialogTitle>
                          <DialogDescription>
                            Review {product.name} for cultural authenticity and appropriateness
                          </DialogDescription>
                        </DialogHeader>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                            <h4 className="text-amber-900 mb-2">Product: {product.name}</h4>
                            <p className="text-amber-700 text-sm mb-2">Tribe: {product.tribe}</p>
                            <p className="text-amber-700 text-sm">Artisan: {product.artisan_name}</p>
                          </div>

                          <div>
                            <Label htmlFor="reviewNotes" className="text-amber-900">
                              Review Notes (Optional)
                            </Label>
                            <Textarea
                              id="reviewNotes"
                              value={reviewNotes}
                              onChange={(e) => setReviewNotes(e.target.value)}
                              placeholder="Add any notes about cultural authenticity, concerns, or approval reasons..."
                              rows={4}
                              className="mt-2"
                            />
                          </div>

                          <div className="flex justify-end space-x-3">
                            <Button
                              variant="outline"
                              onClick={() => handleApproveProduct(product.id, 'rejected')}
                              disabled={reviewing}
                              className="border-red-300 text-red-700 hover:bg-red-50"
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              Reject
                            </Button>
                            <Button
                              onClick={() => handleApproveProduct(product.id, 'approved')}
                              disabled={reviewing}
                              className="bg-green-600 hover:bg-green-700 text-white"
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Approve
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="guidelines" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-amber-900">Cultural Review Guidelines</CardTitle>
              <CardDescription>
                Standards for ensuring cultural authenticity and respect
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {culturalGuidelines.map((guideline, index) => (
                  <div key={index} className="p-4 border border-amber-200 rounded-lg">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                        <guideline.icon className="w-5 h-5 text-amber-600" />
                      </div>
                      <h3 className="text-amber-900">{guideline.title}</h3>
                    </div>
                    <p className="text-amber-700 text-sm">{guideline.description}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-200">
                <h3 className="text-amber-900 mb-3">Key Review Criteria</h3>
                <ul className="space-y-2 text-amber-700 text-sm">
                  <li>• Verify the artisan's cultural connection to the claimed tribe</li>
                  <li>• Ensure traditional techniques and materials are properly represented</li>
                  <li>• Check for cultural sensitivity in product descriptions</li>
                  <li>• Confirm no sacred or ceremonial items are being commercialized</li>
                  <li>• Validate historical and cultural claims made about the product</li>
                  <li>• Assess whether the product honors rather than exploits the culture</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}