import { Card, CardContent } from './ui/card';
import { Mic, Heart, Users, Shield, Sparkles, Globe } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: <Mic className="w-6 h-6" />,
      title: "Share Your Story",
      description: "Record, write, or broadcast your unique journey. Your voice matters and deserves to be heard.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Connect & Inspire",
      description: "Join a global community of women supporting, uplifting, and empowering each other.",
      gradient: "from-pink-500 to-rose-500"
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Find Support",
      description: "Discover stories that resonate with your experiences and connect with those who understand.",
      gradient: "from-rose-500 to-orange-500"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Safe Space",
      description: "Share confidently in a moderated, respectful environment built for authenticity.",
      gradient: "from-purple-600 to-indigo-600"
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Get Discovered",
      description: "Reach audiences who need to hear your message and grow your impact organically.",
      gradient: "from-indigo-600 to-blue-600"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Global Reach",
      description: "Your echo reverberates worldwide, transcending borders and touching lives everywhere.",
      gradient: "from-blue-600 to-cyan-600"
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">
            Why Choose <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Her Echo</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A platform designed by women, for women. Everything you need to share your story and make an impact.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <CardContent className="p-8">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
