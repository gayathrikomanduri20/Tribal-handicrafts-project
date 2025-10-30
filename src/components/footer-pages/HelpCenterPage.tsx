import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { ArrowLeft, Search, MessageCircle, Phone, Mail, Book } from 'lucide-react';

interface HelpCenterPageProps {
  onBack: () => void;
}

export function HelpCenterPage({ onBack }: HelpCenterPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const faqCategories = [
    {
      title: 'Orders & Payments',
      icon: '💳',
      faqs: [
        {
          question: 'How do I place an order?',
          answer: 'Browse our collections, select your desired items, add them to cart, and proceed to checkout. You can pay securely using credit cards, PayPal, or other accepted payment methods.'
        },
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, and Google Pay. All transactions are processed securely.'
        },
        {
          question: 'Can I modify or cancel my order?',
          answer: 'Orders can be modified or cancelled within 2 hours of placement. After this window, please contact our support team as the item may already be in preparation.'
        },
        {
          question: 'Do you offer payment plans?',
          answer: 'Yes, we offer installment payment options for orders over $200 through our partner Klarna. This option will be available at checkout.'
        }
      ]
    },
    {
      title: 'Shipping & Delivery',
      icon: '📦',
      faqs: [
        {
          question: 'How long does shipping take?',
          answer: 'Domestic shipping takes 3-7 business days, while international shipping takes 7-14 business days. Handcrafted items may require additional processing time.'
        },
        {
          question: 'Do you ship internationally?',
          answer: 'Yes, we ship to over 25 countries worldwide. Shipping costs and delivery times vary by destination. Check our shipping page for detailed information.'
        },
        {
          question: 'How can I track my order?',
          answer: 'Once your order ships, you\'ll receive a tracking number via email. Use this number on our tracking page or the carrier\'s website to monitor your shipment.'
        },
        {
          question: 'What if my package is lost or damaged?',
          answer: 'We provide full insurance on all shipments. If your package is lost or arrives damaged, contact us immediately with photos and we\'ll arrange a replacement or refund.'
        }
      ]
    },
    {
      title: 'Products & Authenticity',
      icon: '🎨',
      faqs: [
        {
          question: 'How do you ensure product authenticity?',
          answer: 'Every product undergoes rigorous verification by our cultural consultants. We work directly with artisans and maintain detailed documentation of traditional techniques and cultural significance.'
        },
        {
          question: 'Are the products really handmade?',
          answer: 'Yes, all our products are 100% handmade by skilled tribal artisans using traditional techniques passed down through generations. No mass production or machine-made items.'
        },
        {
          question: 'Do products come with certificates of authenticity?',
          answer: 'Yes, each product includes a certificate of authenticity featuring artisan information, cultural background, and traditional technique details.'
        },
        {
          question: 'Can I request custom products?',
          answer: 'Custom orders are available for many items. Contact the specific artisan through our platform or reach out to our support team to discuss custom requirements and timelines.'
        }
      ]
    },
    {
      title: 'Returns & Exchanges',
      icon: '↩️',
      faqs: [
        {
          question: 'What is your return policy?',
          answer: 'We offer a 30-day return policy for unused items in original condition. Due to the handmade nature of our products, each return is evaluated individually.'
        },
        {
          question: 'How do I return an item?',
          answer: 'Contact our support team to initiate a return. We\'ll provide a return authorization number and prepaid shipping label for eligible returns.'
        },
        {
          question: 'Can I exchange an item?',
          answer: 'Exchanges are possible for items of similar value. Due to the unique nature of handcrafted items, exact replacements may not always be available.'
        },
        {
          question: 'Are custom items returnable?',
          answer: 'Custom or personalized items are generally non-returnable unless they arrive damaged or significantly different from the agreed specifications.'
        }
      ]
    }
  ];

  const contactOptions = [
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our support team',
      availability: 'Available 9 AM - 6 PM EST',
      action: 'Start Chat'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'support@tribalcrafts.com',
      availability: 'Response within 24 hours',
      action: 'Send Email'
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: '1-800-TRIBAL-1',
      availability: 'Mon-Fri 9 AM - 6 PM EST',
      action: 'Call Now'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={onBack}
              className="text-amber-700 hover:text-amber-900 hover:bg-amber-50"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="h-6 w-px bg-amber-300" />
            <div>
              <h1 className="text-3xl text-amber-900">Help Center</h1>
              <p className="text-amber-700">Find answers to your questions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search */}
        <div className="text-center mb-12">
          <h2 className="text-4xl text-amber-900 mb-6">How can we help you?</h2>
          <div className="max-w-lg mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for help..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-amber-300 rounded-lg focus:outline-none focus:border-amber-500 bg-white"
            />
          </div>
        </div>

        {/* Quick Contact Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactOptions.map((option, index) => (
            <Card key={index} className="border-amber-200 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="bg-gradient-to-br from-amber-100 to-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <option.icon className="w-8 h-8 text-amber-700" />
                </div>
                <h3 className="text-xl text-amber-900 mb-2">{option.title}</h3>
                <p className="text-amber-700 mb-2">{option.description}</p>
                <p className="text-sm text-amber-600 mb-4">{option.availability}</p>
                <Button className="bg-amber-600 hover:bg-amber-700 text-white">
                  {option.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ Sections */}
        <div className="space-y-8">
          <div className="text-center mb-8">
            <Book className="w-12 h-12 text-amber-600 mx-auto mb-4" />
            <h3 className="text-3xl text-amber-900 mb-2">Frequently Asked Questions</h3>
            <p className="text-amber-700">Browse our most common questions and answers</p>
          </div>

          {faqCategories.map((category, categoryIndex) => (
            <Card key={categoryIndex} className="border-amber-200">
              <CardContent className="p-6">
                <div className="flex items-center mb-6">
                  <span className="text-2xl mr-3">{category.icon}</span>
                  <h4 className="text-2xl text-amber-900">{category.title}</h4>
                </div>
                
                <Accordion type="single" collapsible className="w-full">
                  {category.faqs.map((faq, faqIndex) => (
                    <AccordionItem 
                      key={faqIndex} 
                      value={`${categoryIndex}-${faqIndex}`}
                      className="border-amber-200"
                    >
                      <AccordionTrigger className="text-left text-amber-900 hover:text-orange-600">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-amber-700 leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Still Need Help */}
        <div className="bg-gradient-to-r from-amber-100 via-orange-50 to-amber-100 rounded-lg p-8 mt-16 text-center">
          <h3 className="text-2xl text-amber-900 mb-4">Still need help?</h3>
          <p className="text-amber-700 mb-6">
            Can't find what you're looking for? Our support team is here to help you with any questions 
            about our products, cultural significance, or artisan stories.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white">
              Contact Support
            </Button>
            <Button variant="outline" className="border-amber-600 text-amber-700 hover:bg-amber-50">
              Browse Collections
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}