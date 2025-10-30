import React, { useState, useEffect } from 'react';
import { User } from '../../App';
import { supabase } from '../../utils/supabase/client';
import { projectId, publicAnonKey } from '../../utils/supabase/info';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Users, Package, ShoppingCart, DollarSign, AlertTriangle, TrendingUp } from 'lucide-react';

interface AdminDashboardProps {
  user: User;
}

interface AdminStats {
  totalUsers: number;
  totalArtisans: number;
  totalCustomers: number;
  totalProducts: number;
  pendingProducts: number;
  totalOrders: number;
  totalRevenue: number;
}

// Supabase client is now imported from the singleton instance

export function AdminDashboard({ user }: AdminDashboardProps) {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchAdminStats();
  }, []);

  const fetchAdminStats = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-78fed5de/stats/admin`, {
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
        },
      });
      
      if (response.ok) {
        const adminStats = await response.json();
        setStats(adminStats);
      }
    } catch (error) {
      console.error('Error fetching admin stats:', error);
    } finally {
      setLoading(false);
    }
  };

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

  const statCards = [
    {
      title: 'Total Users',
      value: stats?.totalUsers || 0,
      description: `${stats?.totalArtisans || 0} artisans, ${stats?.totalCustomers || 0} customers`,
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Products',
      value: stats?.totalProducts || 0,
      description: `${stats?.pendingProducts || 0} pending approval`,
      icon: Package,
      color: 'bg-green-500'
    },
    {
      title: 'Orders',
      value: stats?.totalOrders || 0,
      description: 'Total orders processed',
      icon: ShoppingCart,
      color: 'bg-purple-500'
    },
    {
      title: 'Revenue',
      value: `$${(stats?.totalRevenue || 0).toLocaleString()}`,
      description: 'Total platform revenue',
      icon: DollarSign,
      color: 'bg-amber-500'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl text-amber-900 mb-2">Admin Dashboard</h1>
        <p className="text-amber-700">Welcome back, {user.name}. Here's your platform overview.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat, index) => (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm text-amber-700">{stat.title}</CardTitle>
                  <div className={`w-8 h-8 ${stat.color} rounded-full flex items-center justify-center`}>
                    <stat.icon className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl text-amber-900 mb-1">{stat.value}</div>
                  <p className="text-xs text-amber-600">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-amber-900">Quick Actions</CardTitle>
              <CardDescription>Common administrative tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button 
                  className="bg-amber-600 hover:bg-amber-700 text-white"
                  onClick={() => setActiveTab('products')}
                >
                  <Package className="w-4 h-4 mr-2" />
                  Review Products
                </Button>
                <Button 
                  variant="outline" 
                  className="border-amber-600 text-amber-700"
                  onClick={() => setActiveTab('users')}
                >
                  <Users className="w-4 h-4 mr-2" />
                  Manage Users
                </Button>
                <Button 
                  variant="outline" 
                  className="border-amber-600 text-amber-700"
                  onClick={() => setActiveTab('orders')}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  View Orders
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Alerts */}
          {stats?.pendingProducts && stats.pendingProducts > 0 && (
            <Card className="border-orange-200 bg-orange-50">
              <CardHeader>
                <CardTitle className="text-orange-800 flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  Action Required
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-orange-700">
                  You have {stats.pendingProducts} product{stats.pendingProducts > 1 ? 's' : ''} pending cultural approval.
                </p>
                <Button 
                  className="mt-3 bg-orange-600 hover:bg-orange-700 text-white"
                  onClick={() => setActiveTab('products')}
                >
                  Review Now
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-amber-900">User Management</CardTitle>
              <CardDescription>Manage platform users and their roles</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 border border-amber-200 rounded-lg">
                    <div className="text-2xl text-amber-900 mb-2">{stats?.totalArtisans || 0}</div>
                    <div className="text-amber-700">Artisans</div>
                  </div>
                  <div className="text-center p-4 border border-amber-200 rounded-lg">
                    <div className="text-2xl text-amber-900 mb-2">{stats?.totalCustomers || 0}</div>
                    <div className="text-amber-700">Customers</div>
                  </div>
                  <div className="text-center p-4 border border-amber-200 rounded-lg">
                    <div className="text-2xl text-amber-900 mb-2">
                      {(stats?.totalUsers || 0) - (stats?.totalArtisans || 0) - (stats?.totalCustomers || 0)}
                    </div>
                    <div className="text-amber-700">Other Roles</div>
                  </div>
                </div>
                <p className="text-amber-600 text-center">
                  User management features coming soon...
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-amber-900">Product Management</CardTitle>
              <CardDescription>Monitor and manage platform products</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-amber-200 rounded-lg">
                  <div>
                    <div className="text-amber-900">Total Products</div>
                    <div className="text-2xl text-amber-800">{stats?.totalProducts || 0}</div>
                  </div>
                  <Badge variant="secondary">{stats?.pendingProducts || 0} pending</Badge>
                </div>
                
                {stats?.pendingProducts && stats.pendingProducts > 0 && (
                  <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-orange-600" />
                      <span className="text-orange-800">Pending Approvals</span>
                    </div>
                    <p className="text-orange-700 text-sm">
                      {stats.pendingProducts} product{stats.pendingProducts > 1 ? 's' : ''} waiting for cultural consultant review.
                    </p>
                  </div>
                )}
                
                <p className="text-amber-600 text-center">
                  Detailed product management features coming soon...
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-amber-900">Order Management</CardTitle>
              <CardDescription>Track orders and transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="text-center p-4 border border-amber-200 rounded-lg">
                    <div className="text-2xl text-amber-900 mb-2">{stats?.totalOrders || 0}</div>
                    <div className="text-amber-700">Total Orders</div>
                  </div>
                  <div className="text-center p-4 border border-amber-200 rounded-lg">
                    <div className="text-2xl text-amber-900 mb-2">${(stats?.totalRevenue || 0).toLocaleString()}</div>
                    <div className="text-amber-700">Total Revenue</div>
                  </div>
                </div>
                <p className="text-amber-600 text-center">
                  Detailed order management features coming soon...
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}