import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowLeft, Heart, Users, Globe, Award, Target, Eye, Lightbulb } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface StoryPageProps {
  onBack: () => void;
}

export function StoryPage({ onBack }: StoryPageProps) {
  const timeline = [
    {
      year: '2019',
      title: 'The Beginning',
      description: 'Founded with a vision to bridge traditional craftsmanship with modern commerce, starting with just 5 artisan families.',
      icon: Lightbulb,
    },
    {
      year: '2020',
      title: 'Building Trust',
      description: 'Established our cultural verification program and onboarded our first cultural consultants to ensure authenticity.',
      icon: Users,
    },
    {
      year: '2021',
      title: 'Growing Network',
      description: 'Expanded to support over 100 artisans across 15 different tribal communities, reaching international markets.',
      icon: Globe,
    },
    {
      year: '2022',
      title: 'Recognition',
      description: 'Received awards for cultural preservation and fair trade practices, establishing partnerships with heritage organizations.',
      icon: Award,
    },
    {
      year: '2023',
      title: 'Digital Transformation',
      description: 'Launched our comprehensive platform with role-based dashboards, enabling better communication and streamlined operations.',
      icon: Target,
    },
    {
      year: '2024',
      title: 'Global Impact',
      description: 'Now supporting 500+ artisans across 25 countries, preserving over 1000 years of collective cultural heritage.',
      icon: Heart,
    },
  ];

  const values = [
    {
      title: 'Cultural Authenticity',
      description: 'Every product undergoes rigorous cultural verification to ensure traditional techniques and cultural significance are preserved.',
      icon: Award,
    },
    {
      title: 'Fair Trade',
      description: 'We ensure artisans receive fair compensation for their work, supporting sustainable livelihoods and community development.',
      icon: Users,
    },
    {
      title: 'Heritage Preservation',
      description: 'By connecting traditional crafts with modern markets, we help preserve ancient techniques for future generations.',
      icon: Heart,
    },
    {
      title: 'Global Connection',
      description: 'We bridge cultures by bringing authentic tribal handicrafts to customers worldwide, fostering cultural appreciation.',
      icon: Globe,
    },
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
              Back to Home
            </Button>
            <div className="h-6 w-px bg-amber-300" />
            <div>
              <h1 className="text-3xl text-amber-900">Our Story</h1>
              <p className="text-amber-700">The journey of preserving cultural heritage</p>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-amber-100 via-orange-50 to-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl text-amber-900 mb-6 leading-tight">
                Preserving <span className="text-orange-600">Heritage</span><br />
                Empowering <span className="text-orange-600">Communities</span>
              </h2>
              <p className="text-xl text-amber-700 mb-8 leading-relaxed">
                Our story began with a simple belief: that traditional craftsmanship should thrive in the modern world. 
                We started as a bridge between skilled tribal artisans and customers who value authentic, handcrafted goods.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl text-orange-600 mb-2">500+</div>
                  <div className="text-amber-700">Artisans Supported</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl text-orange-600 mb-2">25+</div>
                  <div className="text-amber-700">Countries Reached</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1710559055621-451811ff73ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXRpdmUlMjB0ZXh0aWxlcyUyMHdlYXZpbmd8ZW58MXx8fHwxNzU4NTMwODkxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Artisan weaving traditional textiles"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl text-amber-900 mb-8">Our Mission</h3>
          <p className="text-2xl text-amber-700 max-w-4xl mx-auto leading-relaxed">
            To create a sustainable ecosystem where traditional artisans can share their cultural heritage 
            with the world while maintaining the authenticity and significance of their crafts.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl text-amber-900 mb-6">Our Journey</h3>
            <p className="text-xl text-amber-700 max-w-3xl mx-auto">
              From a small initiative to a global platform, here's how we've grown while staying true to our core mission.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-amber-300 hidden lg:block"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${index % 2 === 0 ? '' : 'lg:text-right'}`}>
                  {/* Content */}
                  <div className={`${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12 lg:order-2'}`}>
                    <Card className="bg-white border-amber-200 shadow-lg">
                      <CardContent className="p-6">
                        <div className="flex items-center mb-4">
                          <div className="bg-gradient-to-br from-amber-100 to-orange-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                            <item.icon className="w-6 h-6 text-amber-700" />
                          </div>
                          <div>
                            <span className="text-2xl text-orange-600">{item.year}</span>
                            <h4 className="text-xl text-amber-900">{item.title}</h4>
                          </div>
                        </div>
                        <p className="text-amber-700">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Timeline Node */}
                  <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-orange-600 rounded-full border-4 border-white shadow"></div>

                  {/* Image placeholder */}
                  <div className={`${index % 2 === 0 ? 'lg:pl-12 lg:order-2' : 'lg:pr-12'}`}>
                    <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1716876995651-1ff85b65a6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBjcmFmdHMlMjBoYW5kbWFkZSUyMHBvdHRlcnl8ZW58MXx8fHwxNzU4NTMwODg4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                        alt={`${item.title} milestone`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl text-amber-900 mb-6">Our Values</h3>
            <p className="text-xl text-amber-700 max-w-3xl mx-auto">
              These core principles guide everything we do, from product curation to community building.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-amber-200 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-to-br from-amber-100 to-orange-100 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
                      <value.icon className="w-8 h-8 text-amber-700" />
                    </div>
                    <div>
                      <h4 className="text-xl text-amber-900 mb-3">{value.title}</h4>
                      <p className="text-amber-700 leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-gradient-to-r from-amber-100 via-orange-50 to-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-8">
            <Eye className="w-12 h-12 text-orange-600 mr-4" />
            <h3 className="text-4xl text-amber-900">Our Vision</h3>
          </div>
          <p className="text-2xl text-amber-700 max-w-4xl mx-auto mb-12 leading-relaxed">
            A world where traditional craftsmanship is celebrated, preserved, and accessible to all, 
            ensuring that cultural heritage continues to enrich our global community for generations to come.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl text-orange-600 mb-4">🌍</div>
              <h4 className="text-xl text-amber-900 mb-2">Global Reach</h4>
              <p className="text-amber-700">Connecting artisans with customers worldwide</p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-orange-600 mb-4">🏛️</div>
              <h4 className="text-xl text-amber-900 mb-2">Heritage Preservation</h4>
              <p className="text-amber-700">Safeguarding traditional techniques and stories</p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-orange-600 mb-4">🤝</div>
              <h4 className="text-xl text-amber-900 mb-2">Community Impact</h4>
              <p className="text-amber-700">Creating sustainable livelihoods for artisans</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl text-amber-900 mb-6">Join Our Mission</h3>
          <p className="text-xl text-amber-700 mb-8 max-w-3xl mx-auto">
            Every purchase you make helps preserve cultural heritage and support artisan communities. 
            Be part of our story and help us continue this important work.
          </p>
          <Button
            size="lg"
            onClick={onBack}
            className="bg-orange-600 hover:bg-orange-700 text-white px-8"
          >
            Explore Our Collections
          </Button>
        </div>
      </section>
    </div>
  );
}