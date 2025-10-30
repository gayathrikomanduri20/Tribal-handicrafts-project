import React from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { ArrowLeft } from 'lucide-react';

interface PageSection {
  title: string;
  content: string[];
}

interface GenericFooterPageProps {
  onBack: () => void;
  title: string;
  subtitle: string;
  heroTitle: string;
  heroDescription: string;
  sections: PageSection[];
  ctaTitle?: string;
  ctaDescription?: string;
}

export function GenericFooterPage({ 
  onBack, 
  title, 
  subtitle, 
  heroTitle, 
  heroDescription, 
  sections,
  ctaTitle = "Need More Information?",
  ctaDescription = "Contact our team for additional details and support."
}: GenericFooterPageProps) {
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
              <h1 className="text-3xl text-amber-900">{title}</h1>
              <p className="text-amber-700">{subtitle}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-5xl text-amber-900 mb-6">
            {heroTitle.split(' ').map((word, index, array) => 
              index === array.length - 1 ? (
                <span key={index} className="text-orange-600">{word}</span>
              ) : (
                <span key={index}>{word} </span>
              )
            )}
          </h2>
          <p className="text-xl text-amber-700 leading-relaxed max-w-3xl mx-auto">
            {heroDescription}
          </p>
        </div>

        {/* Content Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <Card key={index} className="border-amber-200">
              <CardContent className="p-8">
                <h3 className="text-2xl text-amber-900 mb-6">{section.title}</h3>
                <div className="space-y-4">
                  {section.content.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex} className="text-amber-700 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-amber-100 via-orange-50 to-amber-100 rounded-lg p-8 mt-12 text-center">
          <h3 className="text-2xl text-amber-900 mb-4">{ctaTitle}</h3>
          <p className="text-amber-700 mb-6">{ctaDescription}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white">
              Contact Support
            </Button>
            <Button 
              variant="outline" 
              className="border-amber-600 text-amber-700 hover:bg-amber-50"
              onClick={onBack}
            >
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}