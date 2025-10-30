import React, { useState, useEffect } from 'react';
import { User, Order } from '../../App';
import { supabase } from '../../utils/supabase/client';
import { projectId, publicAnonKey } from '../../utils/supabase/info';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ShoppingBag, Package, Heart, Star, Clock, CheckCircle, Truck } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CustomerDashboardProps {
  user: User;
}

// Supabase client is now imported from the singleton instance

export function CustomerDashboard({ user }: CustomerDashboardProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchCustomerOrders();
  }, []);

  const fetchCustomerOrders = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-78fed5de/orders`, {
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
        },
      });
      
      if (response.ok) {
        const customerOrders = await response.json();
        setOrders(customerOrders);
      }
    } catch (error) {
      console.error('Error fetching customer orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'confirmed':
        return <CheckCircle className="w-4 h-4 text-blue-600" />;
      case 'shipped':
        return <Truck className="w-4 h-4 text-purple-600" />;
      case 'delivered':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);
  const totalItems = orders.reduce((sum, order) => 
    sum + order.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0
  );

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
        <h1 className="text-3xl text-amber-900 mb-2">My Account</h1>
        <p className="text-amber-700">Welcome back, {user.name}. Track your orders and discoveries here.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="orders">My Orders</TabsTrigger>
          <TabsTrigger value="favorites">Favorites</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm text-amber-700">Total Orders</CardTitle>
                <ShoppingBag className="h-4 w-4 text-amber-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-amber-900 mb-1">{orders.length}</div>
                <p className="text-xs text-amber-600">{totalItems} items purchased</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm text-amber-700">Total Spent</CardTitle>
                <Heart className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-amber-900 mb-1">${totalSpent.toLocaleString()}</div>
                <p className="text-xs text-amber-600">Supporting artisans</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm text-amber-700">Loyalty Status</CardTitle>
                <Star className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-amber-900 mb-1">
                  {totalSpent > 500 ? 'Gold' : totalSpent > 200 ? 'Silver' : 'Bronze'}
                </div>
                <p className="text-xs text-amber-600">Heritage Supporter</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle className="text-amber-900">Recent Orders</CardTitle>
              <CardDescription>Your latest purchases</CardDescription>
            </CardHeader>
            <CardContent>
              {orders.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingBag className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                  <p className="text-amber-600 mb-4">You haven't made any orders yet.</p>
                  <Button className="bg-amber-600 hover:bg-amber-700 text-white">
                    Start Shopping
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.slice(0, 3).map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border border-amber-200 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-amber-100 rounded-lg flex items-center justify-center">
                          {order.items[0]?.product?.images?.[0] ? (
                            <ImageWithFallback
                              src={order.items[0].product.images[0]}
                              alt={order.items[0].product.name}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          ) : (
                            <Package className="w-8 h-8 text-amber-600" />
                          )}
                        </div>
                        <div>
                          <div className="text-amber-900">
                            Order #{order.id.slice(0, 8)}
                          </div>
                          <div className="text-sm text-amber-600">
                            {order.items.length} item{order.items.length > 1 ? 's' : ''} • ${order.total}
                          </div>
                          <div className="text-xs text-amber-500">
                            {new Date(order.created_at).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <Badge className={getStatusColor(order.status)}>
                        {getStatusIcon(order.status)}
                        <span className="ml-1 capitalize">{order.status}</span>
                      </Badge>
                    </div>
                  ))}
                  
                  {orders.length > 3 && (
                    <Button 
                      variant="outline" 
                      className="w-full border-amber-600 text-amber-700"
                      onClick={() => setActiveTab('orders')}
                    >
                      View All Orders
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Impact Statement */}
          <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
            <CardHeader>
              <CardTitle className="text-amber-900">Your Impact</CardTitle>
              <CardDescription>How you're supporting tribal communities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl text-amber-900 mb-1">{orders.length}</div>
                  <div className="text-amber-700 text-sm">Artisans Supported</div>
                </div>
                <div>
                  <div className="text-2xl text-amber-900 mb-1">${totalSpent.toLocaleString()}</div>
                  <div className="text-amber-700 text-sm">Direct Impact</div>
                </div>
                <div>
                  <div className="text-2xl text-amber-900 mb-1">{totalItems}</div>
                  <div className="text-amber-700 text-sm">Heritage Pieces Collected</div>
                </div>
              </div>
              <p className="text-center text-amber-600 mt-4 text-sm">
                Thank you for preserving cultural heritage and supporting tribal communities!
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-amber-900">Order History</CardTitle>
              <CardDescription>Track all your purchases and their status</CardDescription>
            </CardHeader>
            <CardContent>
              {orders.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag className="w-16 h-16 text-amber-400 mx-auto mb-4" />
                  <h3 className="text-xl text-amber-900 mb-2">No orders yet</h3>
                  <p className="text-amber-600 mb-6">Start your journey of supporting tribal artisans</p>
                  <Button className="bg-amber-600 hover:bg-amber-700 text-white">
                    Browse Products
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <Card key={order.id} className="border-amber-200">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg text-amber-900">
                              Order #{order.id.slice(0, 8)}
                            </CardTitle>
                            <CardDescription>
                              Placed on {new Date(order.created_at).toLocaleDateString()}
                            </CardDescription>
                          </div>
                          <Badge className={getStatusColor(order.status)}>
                            {getStatusIcon(order.status)}
                            <span className="ml-1 capitalize">{order.status}</span>
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {order.items.map((item, index) => (
                            <div key={index} className="flex items-center space-x-4 p-3 bg-amber-50 rounded-lg">
                              <div className="w-16 h-16 bg-white rounded-lg overflow-hidden">
                                {item.product.images?.[0] ? (
                                  <ImageWithFallback
                                    src={item.product.images[0]}
                                    alt={item.product.name}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full bg-amber-200 flex items-center justify-center">
                                    <Package className="w-6 h-6 text-amber-600" />
                                  </div>
                                )}
                              </div>
                              <div className="flex-1">
                                <div className="text-amber-900">{item.product.name}</div>
                                <div className="text-sm text-amber-600">
                                  by {item.product.artisan_name}
                                </div>
                                <div className="text-sm text-amber-500">
                                  Quantity: {item.quantity} • ${item.product.price} each
                                </div>
                              </div>
                              <div className="text-amber-900">
                                ${(item.product.price * item.quantity).toFixed(2)}
                              </div>
                            </div>
                          ))}
                          
                          <div className="border-t border-amber-200 pt-4">
                            <div className="flex justify-between items-center">
                              <span className="text-amber-900">Total:</span>
                              <span className="text-xl text-amber-900">${order.total.toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="favorites" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-amber-900">Favorite Products</CardTitle>
              <CardDescription>Items you've saved for later</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Heart className="w-16 h-16 text-amber-400 mx-auto mb-4" />
                <h3 className="text-xl text-amber-900 mb-2">No favorites yet</h3>
                <p className="text-amber-600 mb-6">Save products you love to your favorites</p>
                <Button className="bg-amber-600 hover:bg-amber-700 text-white">
                  Explore Products
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-amber-900">Profile Information</CardTitle>
              <CardDescription>Manage your account details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-amber-900">Name</Label>
                    <div className="text-amber-700 mt-1">{user.name}</div>
                  </div>
                  <div>
                    <Label className="text-amber-900">Email</Label>
                    <div className="text-amber-700 mt-1">{user.email}</div>
                  </div>
                  <div>
                    <Label className="text-amber-900">Role</Label>
                    <div className="text-amber-700 mt-1 capitalize">{user.role}</div>
                  </div>
                  <div>
                    <Label className="text-amber-900">Member Since</Label>
                    <div className="text-amber-700 mt-1">
                      {orders.length > 0 
                        ? new Date(orders[orders.length - 1].created_at).toLocaleDateString()
                        : 'Recently joined'
                      }
                    </div>
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button variant="outline" className="border-amber-600 text-amber-700">
                    Edit Profile
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}