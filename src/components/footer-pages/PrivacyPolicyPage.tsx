import React from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { ArrowLeft, Shield, Eye, Lock, UserCheck } from 'lucide-react';

interface PrivacyPolicyPageProps {
  onBack: () => void;
}

export function PrivacyPolicyPage({ onBack }: PrivacyPolicyPageProps) {
  const privacySections = [
    {
      icon: UserCheck,
      title: 'Information We Collect',
      content: [
        'Personal information you provide when creating an account or making purchases',
        'Shipping and billing information for order processing',
        'Communication preferences and contact information',
        'Cultural interests and product preferences to improve your experience'
      ]
    },
    {
      icon: Eye,
      title: 'How We Use Your Information',
      content: [
        'Process orders and provide customer support',
        'Send important updates about your orders and account',
        'Improve our platform and recommend relevant products',
        'Comply with legal obligations and prevent fraud'
      ]
    },
    {
      icon: Lock,
      title: 'Data Protection',
      content: [
        'All data is encrypted in transit and at rest',
        'We use industry-standard security measures',
        'Regular security audits and updates',
        'Limited access to personal information on a need-to-know basis'
      ]
    },
    {
      icon: Shield,
      title: 'Your Rights',
      content: [
        'Access, update, or delete your personal information',
        'Opt-out of marketing communications at any time',
        'Request data portability or restriction of processing',
        'Lodge complaints with relevant data protection authorities'
      ]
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
              <h1 className="text-3xl text-amber-900">Privacy Policy</h1>
              <p className="text-amber-700">How we protect and use your information</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Introduction */}
        <div className="text-center mb-12">
          <h2 className="text-4xl text-amber-900 mb-6">Your Privacy Matters</h2>
          <p className="text-xl text-amber-700 leading-relaxed">
            At TribalCrafts, we are committed to protecting your privacy and handling your 
            personal information with the same care and respect we show for cultural heritage.
          </p>
          <p className="text-sm text-amber-600 mt-4">
            Last updated: December 2024
          </p>
        </div>

        {/* Privacy Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {privacySections.map((section, index) => (
            <Card key={index} className="border-amber-200">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-gradient-to-br from-amber-100 to-orange-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                    <section.icon className="w-6 h-6 text-amber-700" />
                  </div>
                  <h3 className="text-xl text-amber-900">{section.title}</h3>
                </div>
                <ul className="space-y-2">
                  {section.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-amber-700 text-sm flex items-start">
                      <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detailed Sections */}
        <div className="space-y-8">
          <Card className="border-amber-200">
            <CardContent className="p-8">
              <h3 className="text-2xl text-amber-900 mb-4">Information Collection</h3>
              <div className="space-y-4 text-amber-700">
                <p>
                  We collect information you provide directly to us, such as when you create an account, 
                  make a purchase, or contact our support team. This includes:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Name, email address, and contact information</li>
                  <li>Shipping and billing addresses</li>
                  <li>Payment information (processed securely through our payment partners)</li>
                  <li>Cultural interests and product preferences</li>
                  <li>Communications with our support team</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-200">
            <CardContent className="p-8">
              <h3 className="text-2xl text-amber-900 mb-4">Data Sharing</h3>
              <div className="space-y-4 text-amber-700">
                <p>
                  We do not sell, trade, or rent your personal information to third parties. 
                  We may share your information only in the following circumstances:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>With artisans when necessary to fulfill custom orders</li>
                  <li>With shipping partners to deliver your orders</li>
                  <li>With payment processors to handle transactions</li>
                  <li>When required by law or to protect our rights</li>
                  <li>With your explicit consent</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-200">
            <CardContent className="p-8">
              <h3 className="text-2xl text-amber-900 mb-4">Cultural Sensitivity</h3>
              <div className="space-y-4 text-amber-700">
                <p>
                  As a platform dedicated to cultural preservation, we understand the importance 
                  of respecting cultural boundaries in data handling:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>We do not share cultural preference data with external marketers</li>
                  <li>Artisan information is shared only with their explicit consent</li>
                  <li>Cultural significance data is protected and used only for educational purposes</li>
                  <li>We respect traditional protocols regarding sensitive cultural information</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-200">
            <CardContent className="p-8">
              <h3 className="text-2xl text-amber-900 mb-4">Cookies and Tracking</h3>
              <div className="space-y-4 text-amber-700">
                <p>
                  We use cookies and similar technologies to improve your experience on our platform:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Essential cookies for platform functionality</li>
                  <li>Analytics cookies to understand how you use our site</li>
                  <li>Preference cookies to remember your settings</li>
                  <li>Marketing cookies (only with your consent)</li>
                </ul>
                <p className="mt-4">
                  You can control cookie settings through your browser preferences or our 
                  cookie consent manager.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Information */}
        <div className="bg-gradient-to-r from-amber-100 via-orange-50 to-amber-100 rounded-lg p-8 mt-12 text-center">
          <h3 className="text-2xl text-amber-900 mb-4">Questions About Privacy?</h3>
          <p className="text-amber-700 mb-6">
            If you have any questions about this Privacy Policy or how we handle your personal 
            information, please don't hesitate to contact us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white">
              Contact Privacy Team
            </Button>
            <Button variant="outline" className="border-amber-600 text-amber-700 hover:bg-amber-50">
              Email: privacy@tribalcrafts.com
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}