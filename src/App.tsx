import React, { useState, useEffect } from 'react';
import { supabase } from './utils/supabase/client';
import { projectId, publicAnonKey } from './utils/supabase/info';

// Components
import { Navbar } from './components/Navbar';
import { Homepage } from './components/Homepage';
import { Login } from './components/auth/Login';
import { Register } from './components/auth/Register';
import { AdminDashboard } from './components/dashboards/AdminDashboard';
import { ArtisanDashboard } from './components/dashboards/ArtisanDashboard';
import { CustomerDashboard } from './components/dashboards/CustomerDashboard';
import { CulturalConsultantDashboard } from './components/dashboards/CulturalConsultantDashboard';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetails } from './components/ProductDetails';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';
import { ClothingCollections } from './components/ClothingCollections';
import { StoryPage } from './components/StoryPage';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';
// Footer Pages
import { OurStoryPage } from './components/footer-pages/OurStoryPage';
import { CulturalMissionPage } from './components/footer-pages/CulturalMissionPage';
import { HelpCenterPage } from './components/footer-pages/HelpCenterPage';
import { PrivacyPolicyPage } from './components/footer-pages/PrivacyPolicyPage';
import { GenericFooterPage } from './components/footer-pages/GenericFooterPage';

// Types
export interface User {
  id: string;
  email: string;
  role: 'admin' | 'artisan' | 'customer' | 'cultural_consultant';
  name: string;
  avatar?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  artisan_id: string;
  artisan_name: string;
  tribe: string;
  cultural_significance?: string;
  materials: string[];
  status: 'active' | 'pending_approval' | 'approved' | 'rejected';
  created_at: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customer_id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  shipping_address: any;
  created_at: string;
}

// Supabase client is now imported from the singleton instance

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (session?.user) {
        // Fetch user profile with role
        const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-78fed5de/user/profile`, {
          headers: {
            'Authorization': `Bearer ${session.access_token}`,
          },
        });
        
        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
        }
      }
    } catch (error) {
      console.error('Error checking user:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.session) {
        // Fetch user profile
        const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-78fed5de/user/profile`, {
          headers: {
            'Authorization': `Bearer ${data.session.access_token}`,
          },
        });
        
        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
          setCurrentView(userData.role === 'customer' ? 'home' : `${userData.role}-dashboard`);
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const handleRegister = async (email: string, password: string, name: string, role: string) => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-78fed5de/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ email, password, name, role }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Registration failed');
      }

      const userData = await response.json();
      setUser(userData);
      setCurrentView(userData.role === 'customer' ? 'home' : `${userData.role}-dashboard`);
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setCurrentView('home');
    setCart([]);
  };

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
  };

  const updateCartItemQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-amber-800">Loading...</p>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <Homepage 
          onViewProducts={() => setCurrentView('products')}
          onViewProduct={(product) => {
            setSelectedProduct(product);
            setCurrentView('product-details');
          }}
          onExploreCollection={() => setCurrentView('clothing-collections')}
          onLearnOurStory={() => setCurrentView('story')}
        />;
      
      case 'login':
        return <Login 
          onLogin={handleLogin}
          onSwitchToRegister={() => setCurrentView('register')}
        />;
      
      case 'register':
        return <Register 
          onRegister={handleRegister}
          onSwitchToLogin={() => setCurrentView('login')}
        />;
      
      case 'products':
        return <ProductCatalog 
          onViewProduct={(product) => {
            setSelectedProduct(product);
            setCurrentView('product-details');
          }}
        />;
      
      case 'product-details':
        return selectedProduct ? (
          <ProductDetails 
            product={selectedProduct}
            onAddToCart={addToCart}
            onBack={() => setCurrentView('products')}
          />
        ) : null;
      
      case 'cart':
        return <Cart 
          items={cart}
          onUpdateQuantity={updateCartItemQuantity}
          onCheckout={() => setCurrentView('checkout')}
          onContinueShopping={() => setCurrentView('products')}
        />;
      
      case 'checkout':
        return <Checkout 
          items={cart}
          total={getTotalPrice()}
          onOrderComplete={() => {
            setCart([]);
            setCurrentView('home');
          }}
          user={user}
        />;
      
      case 'admin-dashboard':
        return user?.role === 'admin' ? <AdminDashboard user={user} /> : null;
      
      case 'artisan-dashboard':
        return user?.role === 'artisan' ? <ArtisanDashboard user={user} /> : null;
      
      case 'customer-dashboard':
        return user?.role === 'customer' ? <CustomerDashboard user={user} /> : null;
      
      case 'cultural-consultant-dashboard':
        return user?.role === 'cultural_consultant' ? <CulturalConsultantDashboard user={user} /> : null;
      
      case 'clothing-collections':
        return <ClothingCollections 
          onViewProduct={(product) => {
            setSelectedProduct(product);
            setCurrentView('product-details');
          }}
          onBack={() => setCurrentView('home')}
        />;
      
      case 'story':
        return <StoryPage 
          onBack={() => setCurrentView('home')}
        />;
      
      case 'our-story':
        return <OurStoryPage 
          onBack={() => setCurrentView('home')}
        />;
      
      case 'cultural-mission':
        return <CulturalMissionPage 
          onBack={() => setCurrentView('home')}
        />;
      
      case 'help-center':
        return <HelpCenterPage 
          onBack={() => setCurrentView('home')}
        />;
      
      case 'privacy-policy':
        return <PrivacyPolicyPage 
          onBack={() => setCurrentView('home')}
        />;
      
      // About Section
      case 'artisan-partners':
        return <GenericFooterPage 
          onBack={() => setCurrentView('home')}
          title="Artisan Partners"
          subtitle="Meet our skilled craftspeople"
          heroTitle="Our Artisan Community"
          heroDescription="Meet the talented artisans who bring centuries-old traditions to life through their exceptional craftsmanship."
          sections={[
            {
              title: "Partnership Philosophy",
              content: [
                "We believe in true partnerships with our artisans, not just supplier relationships. Each artisan is treated as a valued collaborator in preserving cultural heritage.",
                "Our partnerships are built on mutual respect, fair compensation, and shared commitment to maintaining traditional crafting techniques.",
                "We provide ongoing support including marketing assistance, skill development workshops, and access to global markets."
              ]
            },
            {
              title: "Artisan Selection Process",
              content: [
                "All artisans undergo a careful vetting process to ensure authenticity and quality of their traditional techniques.",
                "We work with cultural consultants to verify the cultural significance and traditional methods used by each artisan.",
                "Priority is given to artisans from indigenous communities who are working to preserve endangered craft traditions."
              ]
            },
            {
              title: "Support & Development",
              content: [
                "Regular workshops on product photography, storytelling, and digital marketing help artisans showcase their work effectively.",
                "We provide interest-free advance payments to help artisans purchase materials and support their families during production periods.",
                "Our cultural preservation fund supports artisans in teaching their skills to younger generations in their communities."
              ]
            }
          ]}
          ctaTitle="Interested in Becoming an Artisan Partner?"
          ctaDescription="If you're a skilled craftsperson working with traditional techniques, we'd love to learn about your work and explore partnership opportunities."
        />;
      
      case 'heritage-preservation':
        return <GenericFooterPage 
          onBack={() => setCurrentView('home')}
          title="Heritage Preservation"
          subtitle="Protecting cultural traditions for future generations"
          heroTitle="Cultural Heritage Protection"
          heroDescription="Our comprehensive approach to preserving traditional crafts and their cultural significance for future generations."
          sections={[
            {
              title: "Documentation & Archive",
              content: [
                "We maintain detailed documentation of traditional techniques, including video recordings of master artisans at work.",
                "Our digital archive contains stories, cultural contexts, and historical backgrounds of each craft tradition.",
                "Working with anthropologists and cultural historians to ensure accurate representation of cultural practices."
              ]
            },
            {
              title: "Knowledge Transfer",
              content: [
                "Supporting master artisans in teaching their skills to younger generations through mentorship programs.",
                "Funding apprenticeship programs in indigenous communities to ensure traditional skills continue.",
                "Creating educational materials that can be used in cultural centers and schools."
              ]
            },
            {
              title: "Cultural Authenticity",
              content: [
                "Every product is verified by cultural consultants to ensure it maintains traditional significance and methods.",
                "We work closely with tribal councils and cultural authorities to respect protocols and boundaries.",
                "Regular cultural sensitivity training for all team members and partners."
              ]
            }
          ]}
        />;
      
      // Support Section
      case 'shipping-info':
        return <GenericFooterPage 
          onBack={() => setCurrentView('home')}
          title="Shipping Information"
          subtitle="Delivery options and timelines"
          heroTitle="Shipping & Delivery"
          heroDescription="We carefully package and ship your handcrafted items to ensure they arrive safely while maintaining their cultural integrity."
          sections={[
            {
              title: "Domestic Shipping (US)",
              content: [
                "Standard shipping: 3-7 business days via USPS or UPS Ground ($8.99)",
                "Express shipping: 1-3 business days via UPS or FedEx ($24.99)",
                "Free standard shipping on orders over $75",
                "All packages include tracking and insurance"
              ]
            },
            {
              title: "International Shipping",
              content: [
                "We ship to over 25 countries worldwide",
                "International standard: 7-14 business days ($19.99-$39.99 depending on destination)",
                "International express: 3-7 business days ($49.99-$89.99)",
                "Customs duties and taxes are the responsibility of the customer"
              ]
            },
            {
              title: "Special Handling",
              content: [
                "Fragile items receive extra protective packaging at no additional cost",
                "Large items may require special shipping arrangements - we'll contact you with options",
                "Custom items may require additional processing time (7-14 days) before shipping"
              ]
            }
          ]}
        />;
      
      case 'returns':
        return <GenericFooterPage 
          onBack={() => setCurrentView('home')}
          title="Returns & Exchanges"
          subtitle="Our return and exchange policy"
          heroTitle="Returns Policy"
          heroDescription="We want you to be completely satisfied with your purchase. Here's our comprehensive returns and exchange policy."
          sections={[
            {
              title: "Return Eligibility",
              content: [
                "Items can be returned within 30 days of delivery in original condition",
                "Products must be unused and in original packaging with all tags attached",
                "Custom or personalized items are generally non-returnable unless defective",
                "Items showing wear, damage, or alteration cannot be accepted for return"
              ]
            },
            {
              title: "Return Process",
              content: [
                "Contact our support team to initiate a return and receive a Return Merchandise Authorization (RMA) number",
                "Package the item securely using the original packaging when possible",
                "Include the RMA number and original receipt or order confirmation",
                "Use the prepaid return label provided by our team"
              ]
            },
            {
              title: "Refunds & Exchanges",
              content: [
                "Refunds are processed within 5-7 business days after we receive the returned item",
                "Original shipping costs are non-refundable unless the return is due to our error",
                "Exchanges are subject to availability - we'll contact you with options",
                "Store credit is available for items outside the return window but in good condition"
              ]
            }
          ]}
        />;
      
      case 'size-guide':
        return <GenericFooterPage 
          onBack={() => setCurrentView('home')}
          title="Size Guide"
          subtitle="Sizing information for our products"
          heroTitle="Product Sizing Guide"
          heroDescription="Since our products are handmade, sizes may vary slightly. Use this guide to find the best fit for jewelry, clothing, and other items."
          sections={[
            {
              title: "Jewelry Sizing",
              content: [
                "Ring sizes: We follow standard US ring sizing. If between sizes, we recommend sizing up for comfort.",
                "Necklace lengths: Choker (14-16\"), Princess (17-19\"), Matinee (20-24\"), Opera (28-36\")",
                "Bracelet sizes: Small (6-7\"), Medium (7-8\"), Large (8-9\"). Adjustable options available.",
                "All measurements are approximate due to handmade nature - variations of ±0.25\" are normal."
              ]
            },
            {
              title: "Clothing & Textiles",
              content: [
                "Traditional garments often have loose, flowing fits different from Western sizing",
                "We provide detailed measurements for chest, waist, hip, and length for each item",
                "Many items are one-size-fits-most or have adjustable features like ties or wraps",
                "Contact us for specific measurements if you're unsure about fit"
              ]
            },
            {
              title: "Home Decor Items",
              content: [
                "All dimensions are listed in the product description (Height x Width x Depth)",
                "Pottery and ceramic items may vary by ±5% due to handmade nature",
                "Textile items like rugs and wall hangings may have slight size variations",
                "Weight is provided for fragile items to help with display planning"
              ]
            }
          ]}
        />;
      
      // Community Section  
      case 'become-artisan':
        return <GenericFooterPage 
          onBack={() => setCurrentView('home')}
          title="Become an Artisan"
          subtitle="Join our community of traditional craftspeople"
          heroTitle="Join Our Artisan Community"
          heroDescription="Are you a skilled craftsperson working with traditional techniques? We'd love to partner with you to share your cultural heritage with the world."
          sections={[
            {
              title: "Who We're Looking For",
              content: [
                "Artisans who practice traditional crafting techniques passed down through generations",
                "Craftspeople from indigenous or tribal communities with authentic cultural connections",
                "Artists committed to preserving cultural heritage and traditional methods",
                "Individuals who can provide cultural context and stories behind their work"
              ]
            },
            {
              title: "Partnership Benefits",
              content: [
                "Access to global markets through our established platform",
                "Fair trade pricing that respects the value of traditional craftsmanship",
                "Marketing support including professional photography and storytelling",
                "Cultural verification process that authenticates and honors your traditional methods"
              ]
            },
            {
              title: "Application Process",
              content: [
                "Submit samples of your work along with detailed information about your techniques",
                "Provide documentation of your cultural connection and traditional training",
                "Participate in an interview with our cultural consultants",
                "Complete a small test project to demonstrate quality and authenticity"
              ]
            }
          ]}
          ctaTitle="Ready to Apply?"
          ctaDescription="Fill out our artisan application form and join our community of traditional craftspeople preserving cultural heritage."
        />;
      
      case 'cultural-consultant':
        return <GenericFooterPage 
          onBack={() => setCurrentView('home')}
          title="Cultural Consultant"
          subtitle="Join our cultural verification team"
          heroTitle="Become a Cultural Consultant"
          heroDescription="Help us maintain cultural authenticity and respect by joining our team of cultural experts and tribal consultants."
          sections={[
            {
              title: "Role & Responsibilities",
              content: [
                "Review products for cultural authenticity and traditional technique verification",
                "Provide cultural context and educational content for product listings",
                "Work with artisans to ensure respectful representation of cultural traditions",
                "Participate in cultural sensitivity training and community outreach programs"
              ]
            },
            {
              title: "Qualifications",
              content: [
                "Deep knowledge of specific tribal or indigenous cultural traditions",
                "Academic background in anthropology, cultural studies, or related field preferred",
                "Strong connection to and respect for traditional crafts and their cultural significance",
                "Excellent communication skills and ability to work with diverse communities"
              ]
            },
            {
              title: "Compensation & Benefits",
              content: [
                "Competitive hourly rates for consultation and review work",
                "Flexible schedule with remote work opportunities",
                "Opportunity to contribute to cultural preservation initiatives",
                "Professional development support and cultural education resources"
              ]
            }
          ]}
          ctaTitle="Interested in Consulting?"
          ctaDescription="Apply to join our team of cultural consultants and help preserve traditional crafts with proper respect and authenticity."
        />;
      
      case 'wholesale':
        return <GenericFooterPage 
          onBack={() => setCurrentView('home')}
          title="Wholesale Program"
          subtitle="Partner with us for retail opportunities"
          heroTitle="Wholesale Partnership"
          heroDescription="Bring authentic tribal handicrafts to your retail space while supporting traditional artisans and cultural preservation."
          sections={[
            {
              title: "Partnership Benefits",
              content: [
                "Access to exclusive authentic tribal handicrafts not available through other channels",
                "Competitive wholesale pricing with attractive retail margins",
                "Educational materials and cultural context for each product line",
                "Marketing support including high-quality product photography and cultural stories"
              ]
            },
            {
              title: "Requirements",
              content: [
                "Established retail presence (physical store, established online presence, or trade show participation)",
                "Commitment to respectful presentation of cultural products and their significance",
                "Minimum initial order requirements (varies by product category)",
                "Agreement to our cultural respect guidelines and authenticity standards"
              ]
            },
            {
              title: "Product Categories",
              content: [
                "Traditional jewelry and accessories from various tribal artisans",
                "Handwoven textiles and clothing items",
                "Pottery and ceramic works using traditional techniques",
                "Home decor items including baskets, sculptures, and functional art"
              ]
            }
          ]}
          ctaTitle="Ready to Partner?"
          ctaDescription="Contact our wholesale team to discuss partnership opportunities and receive our complete wholesale catalog."
        />;
      
      case 'press-kit':
        return <GenericFooterPage 
          onBack={() => setCurrentView('home')}
          title="Press Kit"
          subtitle="Media resources and brand information"
          heroTitle="Media & Press Resources"
          heroDescription="Download our press kit for media coverage, interviews, and partnership opportunities with TribalCrafts."
          sections={[
            {
              title: "Brand Assets",
              content: [
                "High-resolution TribalCrafts logos in various formats (PNG, SVG, EPS)",
                "Brand color palette and typography guidelines",
                "Product photography library with high-resolution images",
                "Artisan portrait gallery for feature stories and interviews"
              ]
            },
            {
              title: "Company Information",
              content: [
                "Complete company fact sheet with founding story and mission statement",
                "Key statistics on artisan partnerships and cultural preservation impact",
                "Executive team biographies and leadership contact information",
                "Timeline of major milestones and company achievements"
              ]
            },
            {
              title: "Story Angles",
              content: [
                "Cultural preservation efforts and traditional technique documentation",
                "Fair trade practices and sustainable artisan community support",
                "Individual artisan success stories and cultural heritage preservation",
                "Educational initiatives and cultural awareness programs"
              ]
            }
          ]}
          ctaTitle="Need Additional Information?"
          ctaDescription="Contact our media relations team for interviews, additional assets, or custom story development."
        />;
      
      default:
        return <Homepage 
          onViewProducts={() => setCurrentView('products')}
          onViewProduct={(product) => {
            setSelectedProduct(product);
            setCurrentView('product-details');
          }}
          onExploreCollection={() => setCurrentView('clothing-collections')}
          onLearnOurStory={() => setCurrentView('story')}
        />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
      <Navbar 
        user={user}
        cartItemCount={getTotalItems()}
        onNavigate={setCurrentView}
        onLogout={handleLogout}
      />
      
      <main className="min-h-screen">
        {renderContent()}
      </main>
      
      <Footer onNavigate={setCurrentView} />
      <Toaster />
    </div>
  );
}