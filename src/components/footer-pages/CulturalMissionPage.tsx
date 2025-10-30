import React from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { ArrowLeft, Leaf, Heart, Shield, Globe } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CulturalMissionPageProps {
  onBack: () => void;
}

export function CulturalMissionPage({ onBack }: CulturalMissionPageProps) {
  const missionPillars = [
    {
      icon: Shield,
      title: 'Cultural Authenticity',
      description: 'Every product undergoes rigorous cultural verification by tribal consultants to ensure traditional techniques and cultural significance are preserved.',
    },
    {
      icon: Heart,
      title: 'Fair Trade Practices',
      description: 'We ensure artisans receive fair compensation for their work, supporting sustainable livelihoods and community development.',
    },
    {
      icon: Leaf,
      title: 'Environmental Sustainability',
      description: 'Supporting traditional methods that use sustainable materials and eco-friendly practices passed down through generations.',
    },
    {
      icon: Globe,
      title: 'Global Connection',
      description: 'Building bridges between cultures by bringing authentic tribal handicrafts to customers worldwide, fostering cultural appreciation.',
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
              Back
            </Button>
            <div className="h-6 w-px bg-amber-300" />
            <div>
              <h1 className="text-3xl text-amber-900">Cultural Mission</h1>
              <p className="text-amber-700">Our commitment to cultural preservation</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl text-amber-900 mb-6">
            Preserving <span className="text-orange-600">Heritage</span>
          </h2>
          <p className="text-xl text-amber-700 leading-relaxed max-w-4xl mx-auto">
            Our cultural mission goes beyond commerce. We are guardians of tradition, advocates 
            for artisans, and bridges between ancient wisdom and modern appreciation.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-amber-100 via-orange-50 to-amber-100 rounded-lg p-12 mb-16 text-center">
          <h3 className="text-3xl text-amber-900 mb-6">Our Mission Statement</h3>
          <p className="text-2xl text-amber-700 leading-relaxed italic">
            "To create a sustainable ecosystem where traditional artisans can share their cultural 
            heritage with the world while maintaining the authenticity, significance, and respect 
            that their crafts deserve."
          </p>
        </div>

        {/* Mission Pillars */}
        <div className="mb-16">
          <h3 className="text-4xl text-amber-900 mb-12 text-center">Our Four Pillars</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {missionPillars.map((pillar, index) => (
              <Card key={index} className="border-amber-200 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-to-br from-amber-100 to-orange-100 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
                      <pillar.icon className="w-8 h-8 text-amber-700" />
                    </div>
                    <div>
                      <h4 className="text-xl text-amber-900 mb-3">{pillar.title}</h4>
                      <p className="text-amber-700 leading-relaxed">{pillar.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Impact Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl text-amber-900 mb-6">Our Cultural Impact</h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-xl text-amber-900 mb-2">Technique Preservation</h4>
                <p className="text-amber-700">
                  Working with over 50 different traditional crafting techniques, from pottery 
                  and weaving to metalwork and carving, ensuring these skills pass to new generations.
                </p>
              </div>
              <div>
                <h4 className="text-xl text-amber-900 mb-2">Community Support</h4>
                <p className="text-amber-700">
                  Supporting entire communities by providing sustainable income sources, allowing 
                  families to stay in their ancestral lands while maintaining their cultural practices.
                </p>
              </div>
              <div>
                <h4 className="text-xl text-amber-900 mb-2">Educational Outreach</h4>
                <p className="text-amber-700">
                  Each product comes with detailed cultural context, teaching customers about 
                  the traditions, meanings, and stories behind every piece.
                </p>
              </div>
            </div>
          </div>
          <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1710559055621-451811ff73ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXRpdmUlMjB0ZXh0aWxlcyUyMHdlYXZpbmd8ZW58MXx8fHwxNzU4NTMwODkxfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Traditional artisan at work"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Values in Action */}
        <div className="bg-white rounded-lg p-8 shadow-lg border border-amber-200 mb-16">
          <h3 className="text-3xl text-amber-900 mb-8 text-center">Values in Action</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🤝</div>
              <h4 className="text-xl text-amber-900 mb-2">Respectful Partnership</h4>
              <p className="text-amber-700">
                Working with artisans as partners, not suppliers, ensuring their voices are heard 
                in every decision.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🌱</div>
              <h4 className="text-xl text-amber-900 mb-2">Sustainable Growth</h4>
              <p className="text-amber-700">
                Growing our platform while maintaining the integrity and authenticity of 
                traditional crafts.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">📚</div>
              <h4 className="text-xl text-amber-900 mb-2">Cultural Education</h4>
              <p className="text-amber-700">
                Every purchase becomes a learning opportunity about diverse cultures and 
                their rich traditions.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h3 className="text-3xl text-amber-900 mb-6">Join Our Mission</h3>
          <p className="text-xl text-amber-700 mb-8 max-w-3xl mx-auto">
            Every purchase you make supports our cultural mission. When you buy from TribalCrafts, 
            you become part of a global community dedicated to preserving cultural heritage for 
            future generations.
          </p>
          <Button
            size="lg"
            onClick={onBack}
            className="bg-orange-600 hover:bg-orange-700 text-white px-8"
          >
            Explore Our Collections
          </Button>
        </div>
      </div>
    </div>
  );
}