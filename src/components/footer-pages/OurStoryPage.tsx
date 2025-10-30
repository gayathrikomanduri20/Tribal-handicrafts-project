import React from 'react';
import { Button } from '../ui/button';
import { ArrowLeft, Heart, Users, Globe, Award } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface OurStoryPageProps {
  onBack: () => void;
}

export function OurStoryPage({ onBack }: OurStoryPageProps) {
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
              <h1 className="text-3xl text-amber-900">Our Story</h1>
              <p className="text-amber-700">The journey of preserving cultural heritage</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl text-amber-900 mb-6">
            From Vision to <span className="text-orange-600">Reality</span>
          </h2>
          <p className="text-xl text-amber-700 leading-relaxed max-w-3xl mx-auto">
            TribalCrafts began with a simple yet powerful belief: that traditional craftsmanship 
            should not only survive but thrive in the modern world.
          </p>
        </div>

        {/* Story Content */}
        <div className="space-y-16">
          {/* The Beginning */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl text-amber-900 mb-6">The Beginning</h3>
              <p className="text-lg text-amber-700 mb-6 leading-relaxed">
                In 2019, our founder witnessed the struggle of talented tribal artisans who created 
                beautiful, authentic handicrafts but lacked access to global markets. Many traditional 
                crafts were disappearing as young people moved to cities for work.
              </p>
              <p className="text-lg text-amber-700 leading-relaxed">
                We started with just five artisan families, setting up a small workshop in Santa Fe, 
                New Mexico. Our goal was simple: connect skilled craftspeople with customers who 
                value authenticity and cultural heritage.
              </p>
            </div>
            <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1716876995651-1ff85b65a6d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmliYWwlMjBjcmFmdHMlMjBoYW5kbWFkZSUyMHBvdHRlcnl8ZW58MXx8fHwxNzU4NTMwODg4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Traditional pottery making"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Building Trust */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1710559055621-451811ff73ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXRpdmUlMjB0ZXh0aWxlcyUyMHdlYXZpbmd8ZW58MXx8fHwxNzU4NTMwODkxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Traditional weaving"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h3 className="text-3xl text-amber-900 mb-6">Building Trust</h3>
              <p className="text-lg text-amber-700 mb-6 leading-relaxed">
                By 2020, we recognized the need for cultural authenticity verification. We established 
                our cultural consultant program, bringing in respected tribal elders and cultural 
                experts to ensure every product maintains its traditional significance.
              </p>
              <p className="text-lg text-amber-700 leading-relaxed">
                This wasn't just about quality control—it was about respect. Each piece needed to 
                honor the cultural traditions it represented while providing fair compensation to 
                the artisans who created it.
              </p>
            </div>
          </div>

          {/* Growth and Impact */}
          <div className="bg-white rounded-lg p-8 shadow-lg border border-amber-200">
            <h3 className="text-3xl text-amber-900 mb-8 text-center">Our Growth</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-gradient-to-br from-amber-100 to-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-amber-700" />
                </div>
                <div className="text-3xl text-orange-600 mb-2">500+</div>
                <div className="text-amber-700">Artisans Supported</div>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-br from-amber-100 to-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-amber-700" />
                </div>
                <div className="text-3xl text-orange-600 mb-2">25+</div>
                <div className="text-amber-700">Countries Reached</div>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-br from-amber-100 to-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-amber-700" />
                </div>
                <div className="text-3xl text-orange-600 mb-2">1000+</div>
                <div className="text-amber-700">Years of Heritage</div>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-br from-amber-100 to-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-amber-700" />
                </div>
                <div className="text-3xl text-orange-600 mb-2">10K+</div>
                <div className="text-amber-700">Happy Customers</div>
              </div>
            </div>
          </div>

          {/* Today */}
          <div className="text-center">
            <h3 className="text-3xl text-amber-900 mb-6">Today</h3>
            <p className="text-xl text-amber-700 leading-relaxed mb-8 max-w-3xl mx-auto">
              Today, TribalCrafts is a thriving platform that connects artisans from around the world 
              with customers who appreciate authentic craftsmanship. We've built a comprehensive system 
              that ensures cultural authenticity, fair trade practices, and sustainable livelihoods 
              for traditional craftspeople.
            </p>
            <p className="text-lg text-amber-700 leading-relaxed mb-8 max-w-3xl mx-auto">
              But our story is far from over. Every product sold, every artisan supported, and every 
              cultural tradition preserved adds another chapter to our ongoing mission of keeping 
              heritage alive in the modern world.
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
    </div>
  );
}