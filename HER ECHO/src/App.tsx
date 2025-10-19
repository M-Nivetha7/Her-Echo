import { useState } from 'react';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Mic, Sparkles, Play, ChevronRight } from 'lucide-react';
import { FeaturesSection } from './components/FeaturesSection';
import { StoriesSection } from './components/StoriesSection';
import { CTASection } from './components/CTASection';
import { SignInDialog } from './components/SignInDialog';
import { VideoDialog } from './components/VideoDialog';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [signInOpen, setSignInOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  const handleGetStarted = () => {
    toast.success('Welcome to Her Echo!', {
      description: 'Creating your account...'
    });
    setTimeout(() => {
      window.location.href = '#community';
    }, 1000);
  };

  const handleWatchDemo = () => {
    setVideoOpen(true);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-pink-50 to-white">
      <Toaster />
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                <Mic className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl tracking-tight">HER ECHO</span>
            </button>
            <div className="hidden md:flex items-center gap-8">
              <button 
                onClick={() => scrollToSection('features')} 
                className="text-gray-700 hover:text-purple-600 transition-colors"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection('stories')} 
                className="text-gray-700 hover:text-purple-600 transition-colors"
              >
                Stories
              </button>
              <button 
                onClick={() => scrollToSection('community')} 
                className="text-gray-700 hover:text-purple-600 transition-colors"
              >
                Community
              </button>
              <Button 
                variant="outline" 
                className="border-purple-200 hover:border-purple-400"
                onClick={() => setSignInOpen(true)}
              >
                Sign In
              </Button>
              <Button 
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                onClick={handleGetStarted}
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200 border-0">
                <Sparkles className="w-3 h-3 mr-1" />
                Amplifying Women's Voices
              </Badge>
              <h1 className="text-5xl md:text-6xl lg:text-7xl tracking-tight">
                Your Voice,
                <span className="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Amplified
                </span>
              </h1>
              <p className="text-lg text-gray-600 max-w-lg">
                Her Echo is a platform where women's stories resonate, inspire, and create lasting impact. 
                Share your journey, connect with others, and let your voice echo across communities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  onClick={handleGetStarted}
                >
                  Start Your Story
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-purple-200 hover:border-purple-400"
                  onClick={handleWatchDemo}
                >
                  <Play className="w-4 h-4 mr-2" />
                  Watch Demo
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="text-3xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">50K+</div>
                  <div className="text-sm text-gray-600">Stories Shared</div>
                </div>
                <div className="w-px h-12 bg-purple-200"></div>
                <div>
                  <div className="text-3xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">120+</div>
                  <div className="text-sm text-gray-600">Countries</div>
                </div>
                <div className="w-px h-12 bg-purple-200"></div>
                <div>
                  <div className="text-3xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">1M+</div>
                  <div className="text-sm text-gray-600">Community Members</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 rounded-3xl blur-3xl opacity-20"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1684981335687-89ddfd3524ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNpbGhvdWV0dGUlMjBzdW5zZXR8ZW58MXx8fHwxNzYwODcyMDkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Woman silhouette at sunset"
                className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <FeaturesSection />

      {/* Stories Section */}
      <StoriesSection />

      {/* CTA Section */}
      <CTASection />

      {/* Footer */}
      <footer className="bg-gradient-to-br from-purple-900 to-pink-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
                  <Mic className="w-5 h-5" />
                </div>
                <span className="text-xl tracking-tight">HER ECHO</span>
              </div>
              <p className="text-purple-200 text-sm">
                Amplifying women's voices, one story at a time.
              </p>
            </div>
            <div>
              <h4 className="mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-purple-200">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors">Features</button></li>
                <li><button onClick={() => scrollToSection('stories')} className="hover:text-white transition-colors">Stories</button></li>
                <li><button onClick={() => scrollToSection('community')} className="hover:text-white transition-colors">Community</button></li>
                <li><button onClick={() => toast.info('Pricing coming soon!')} className="hover:text-white transition-colors">Pricing</button></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-purple-200">
                <li><button onClick={() => toast.info('Blog coming soon!')} className="hover:text-white transition-colors">Blog</button></li>
                <li><button onClick={() => toast.info('Guidelines coming soon!')} className="hover:text-white transition-colors">Guidelines</button></li>
                <li><button onClick={() => toast.info('Help Center coming soon!')} className="hover:text-white transition-colors">Help Center</button></li>
                <li><button onClick={() => toast.info('Contact form coming soon!')} className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-purple-200">
                <li><button onClick={() => toast.info('Privacy policy coming soon!')} className="hover:text-white transition-colors">Privacy</button></li>
                <li><button onClick={() => toast.info('Terms coming soon!')} className="hover:text-white transition-colors">Terms</button></li>
                <li><button onClick={() => toast.info('Cookie policy coming soon!')} className="hover:text-white transition-colors">Cookies</button></li>
                <li><button onClick={() => toast.info('Licenses coming soon!')} className="hover:text-white transition-colors">Licenses</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-purple-200">
            © 2025 Her Echo. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Dialogs */}
      <SignInDialog open={signInOpen} onOpenChange={setSignInOpen} />
      <VideoDialog 
        open={videoOpen} 
        onOpenChange={setVideoOpen}
        videoId="YWyI5Knezo4"
        title="Her Echo Platform Demo"
      />
    </div>
  );
}
