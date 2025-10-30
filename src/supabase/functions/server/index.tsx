import { Hono } from 'npm:hono'
import { cors } from 'npm:hono/cors'
import { logger } from 'npm:hono/logger'
import { createClient } from 'npm:@supabase/supabase-js'
import * as kv from './kv_store.tsx'

const app = new Hono()

app.use('*', cors())
app.use('*', logger(console.log))

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
)

// Auth routes
app.post('/make-server-78fed5de/auth/register', async (c) => {
  try {
    const { email, password, name, role } = await c.req.json()

    // Create user with Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role },
      email_confirm: true // Auto-confirm since no email server configured
    })

    if (error) {
      console.log('Auth registration error:', error)
      return c.json({ error: error.message }, 400)
    }

    // Store user profile in KV store
    const userProfile = {
      id: data.user.id,
      email,
      name,
      role,
      avatar: null,
      created_at: new Date().toISOString()
    }

    await kv.set(`user:${data.user.id}`, userProfile)
    await kv.set(`user_by_email:${email}`, data.user.id)

    return c.json(userProfile)
  } catch (error) {
    console.log('Registration error:', error)
    return c.json({ error: 'Registration failed' }, 500)
  }
})

app.get('/make-server-78fed5de/user/profile', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken)
    if (!user || error) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const profile = await kv.get(`user:${user.id}`)
    if (!profile) {
      return c.json({ error: 'Profile not found' }, 404)
    }

    return c.json(profile)
  } catch (error) {
    console.log('Profile fetch error:', error)
    return c.json({ error: 'Failed to fetch profile' }, 500)
  }
})

// Product routes
app.get('/make-server-78fed5de/products', async (c) => {
  try {
    const products = await kv.getByPrefix('product:')
    const activeProducts = products.filter(p => p.status === 'active' || p.status === 'approved')
    return c.json(activeProducts)
  } catch (error) {
    console.log('Products fetch error:', error)
    return c.json({ error: 'Failed to fetch products' }, 500)
  }
})

app.get('/make-server-78fed5de/products/:id', async (c) => {
  try {
    const id = c.req.param('id')
    const product = await kv.get(`product:${id}`)
    
    if (!product) {
      return c.json({ error: 'Product not found' }, 404)
    }

    return c.json(product)
  } catch (error) {
    console.log('Product fetch error:', error)
    return c.json({ error: 'Failed to fetch product' }, 500)
  }
})

app.post('/make-server-78fed5de/products', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken)
    if (!user || error) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const userProfile = await kv.get(`user:${user.id}`)
    if (!userProfile || userProfile.role !== 'artisan') {
      return c.json({ error: 'Only artisans can create products' }, 403)
    }

    const productData = await c.req.json()
    const productId = crypto.randomUUID()
    
    const product = {
      id: productId,
      ...productData,
      artisan_id: user.id,
      artisan_name: userProfile.name,
      status: 'pending_approval',
      created_at: new Date().toISOString()
    }

    await kv.set(`product:${productId}`, product)
    
    return c.json(product)
  } catch (error) {
    console.log('Product creation error:', error)
    return c.json({ error: 'Failed to create product' }, 500)
  }
})

app.put('/make-server-78fed5de/products/:id/approve', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken)
    if (!user || error) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const userProfile = await kv.get(`user:${user.id}`)
    if (!userProfile || userProfile.role !== 'cultural_consultant') {
      return c.json({ error: 'Only cultural consultants can approve products' }, 403)
    }

    const productId = c.req.param('id')
    const product = await kv.get(`product:${productId}`)
    
    if (!product) {
      return c.json({ error: 'Product not found' }, 404)
    }

    const { status } = await c.req.json()
    product.status = status
    product.approved_by = user.id
    product.approved_at = new Date().toISOString()

    await kv.set(`product:${productId}`, product)
    
    return c.json(product)
  } catch (error) {
    console.log('Product approval error:', error)
    return c.json({ error: 'Failed to approve product' }, 500)
  }
})

// Order routes
app.post('/make-server-78fed5de/orders', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken)
    if (!user || error) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const orderData = await c.req.json()
    const orderId = crypto.randomUUID()
    
    const order = {
      id: orderId,
      customer_id: user.id,
      ...orderData,
      status: 'pending',
      created_at: new Date().toISOString()
    }

    await kv.set(`order:${orderId}`, order)
    await kv.set(`user_order:${user.id}:${orderId}`, orderId)
    
    return c.json(order)
  } catch (error) {
    console.log('Order creation error:', error)
    return c.json({ error: 'Failed to create order' }, 500)
  }
})

app.get('/make-server-78fed5de/orders', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken)
    if (!user || error) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const userProfile = await kv.get(`user:${user.id}`)
    
    if (userProfile.role === 'admin') {
      // Admin can see all orders
      const orders = await kv.getByPrefix('order:')
      return c.json(orders)
    } else if (userProfile.role === 'customer') {
      // Customer can see their own orders
      const orderIds = await kv.getByPrefix(`user_order:${user.id}:`)
      const orders = await Promise.all(
        orderIds.map(async (orderId) => await kv.get(`order:${orderId}`))
      )
      return c.json(orders.filter(Boolean))
    } else if (userProfile.role === 'artisan') {
      // Artisan can see orders containing their products
      const allOrders = await kv.getByPrefix('order:')
      const artisanOrders = allOrders.filter(order => 
        order.items.some(item => item.product.artisan_id === user.id)
      )
      return c.json(artisanOrders)
    }

    return c.json([])
  } catch (error) {
    console.log('Orders fetch error:', error)
    return c.json({ error: 'Failed to fetch orders' }, 500)
  }
})

// Dashboard stats
app.get('/make-server-78fed5de/stats/admin', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken)
    if (!user || error) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const userProfile = await kv.get(`user:${user.id}`)
    if (!userProfile || userProfile.role !== 'admin') {
      return c.json({ error: 'Admin access required' }, 403)
    }

    const users = await kv.getByPrefix('user:')
    const products = await kv.getByPrefix('product:')
    const orders = await kv.getByPrefix('order:')

    const stats = {
      totalUsers: users.length,
      totalArtisans: users.filter(u => u.role === 'artisan').length,
      totalCustomers: users.filter(u => u.role === 'customer').length,
      totalProducts: products.length,
      pendingProducts: products.filter(p => p.status === 'pending_approval').length,
      totalOrders: orders.length,
      totalRevenue: orders.reduce((sum, order) => sum + (order.total || 0), 0)
    }

    return c.json(stats)
  } catch (error) {
    console.log('Admin stats error:', error)
    return c.json({ error: 'Failed to fetch stats' }, 500)
  }
})

// Content approval routes for cultural consultants
app.get('/make-server-78fed5de/content/pending', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    if (!accessToken) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken)
    if (!user || error) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const userProfile = await kv.get(`user:${user.id}`)
    if (!userProfile || userProfile.role !== 'cultural_consultant') {
      return c.json({ error: 'Cultural consultant access required' }, 403)
    }

    const products = await kv.getByPrefix('product:')
    const pendingProducts = products.filter(p => p.status === 'pending_approval')
    
    return c.json(pendingProducts)
  } catch (error) {
    console.log('Pending content fetch error:', error)
    return c.json({ error: 'Failed to fetch pending content' }, 500)
  }
})

Deno.serve(app.fetch)