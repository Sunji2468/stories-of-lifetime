import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SparklesIcon, HeartIcon, TargetIcon, UsersIcon } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black mb-4">About Many Stories</h1>
          <p className="text-muted-foreground text-lg">
            Preserving memories, celebrating milestones
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SparklesIcon className="h-5 w-5 text-primary" />
              Our Mission
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              Stories of Lifetime is dedicated to helping you capture and preserve the most
              meaningful moments of your life. We believe that every milestone, big or small,
              deserves to be remembered and celebrated. Our platform provides a beautiful,
              intuitive way to document your journey through life's adventures.
            </p>
          </CardContent>
        </Card>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex flex-col items-center gap-2 text-center text-base">
                <div className="w-12 h-12 bg-primary/20 border-3 border-foreground flex items-center justify-center">
                  <HeartIcon className="h-6 w-6 text-primary" />
                </div>
                Cherish Moments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center">
                Create a visual timeline of your life's most precious memories and milestones.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex flex-col items-center gap-2 text-center text-base">
                <div className="w-12 h-12 bg-accent/20 border-3 border-foreground flex items-center justify-center">
                  <TargetIcon className="h-6 w-6 text-accent" />
                </div>
                Track Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center">
                Visualize your journey and see how far you've come over the years.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex flex-col items-center gap-2 text-center text-base">
                <div className="w-12 h-12 bg-secondary/50 border-3 border-foreground flex items-center justify-center">
                  <UsersIcon className="h-6 w-6 text-foreground" />
                </div>
                Share Stories
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center">
                Inspire others by sharing your experiences and celebrating achievements.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Why Section */}
        <Card>
          <CardHeader>
            <CardTitle>Why Preserve Your Milestones?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Reflect on Your Growth</h3>
              <p className="text-muted-foreground text-sm">
                Looking back at your journey helps you appreciate how much you've grown and
                overcome challenges along the way.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Inspire Your Future</h3>
              <p className="text-muted-foreground text-sm">
                Your past achievements serve as motivation to continue pursuing your dreams
                and creating new milestones.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Create a Legacy</h3>
              <p className="text-muted-foreground text-sm">
                Your story matters. By documenting your journey, you create a legacy that
                can inspire generations to come.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center mt-12 p-8 rounded-none bg-secondary/30 border-3 border-foreground">
          <h2 className="text-2xl font-black mb-3">Start Your Journey Today</h2>
          <p className="text-muted-foreground mb-6">
            Don't let your precious moments fade away. Start documenting your story now.
          </p>
        </div>
      </div>
    </div>
  );
}
