import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Play, Heart, MessageCircle } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { VideoDialog } from './VideoDialog';
import { toast } from 'sonner@2.0.3';

export function StoriesSection() {
  const [selectedVideo, setSelectedVideo] = useState<{ id: string; title: string } | null>(null);

  const stories = [
    {
      id: 1,
      author: "Sarah Chen",
      title: "Women in Tech: Breaking Barriers",
      category: "Career",
      videoId: "jFHRfxgBWZE",
      thumbnail: "https://img.youtube.com/vi/jFHRfxgBWZE/maxresdefault.jpg",
      excerpt: "Inspiring stories from women leaders in technology sharing their journey to success.",
      likes: 2834,
      comments: 156,
      duration: "18:42"
    },
    {
      id: 2,
      author: "Maria Rodriguez",
      title: "The Power of Women Supporting Women",
      category: "Personal Growth",
      videoId: "nFpS5E9vLSI",
      thumbnail: "https://img.youtube.com/vi/nFpS5E9vLSI/maxresdefault.jpg",
      excerpt: "A powerful talk about building communities and lifting each other up.",
      likes: 3421,
      comments: 203,
      duration: "15:23"
    },
    {
      id: 3,
      author: "Aisha Patel",
      title: "Women's Empowerment Through Storytelling",
      category: "Wellness",
      videoId: "YWyI5Knezo4",
      thumbnail: "https://img.youtube.com/vi/YWyI5Knezo4/maxresdefault.jpg",
      excerpt: "Discovering the transformative power of sharing our authentic stories.",
      likes: 4112,
      comments: 287,
      duration: "12:15"
    }
  ];

  const handleLike = (storyId: number) => {
    toast.success('Story liked!', {
      description: 'Added to your favorites'
    });
  };

  const handleComment = (storyId: number) => {
    toast.info('Comments coming soon!', {
      description: 'Share your thoughts on this story'
    });
  };

  const handlePlayVideo = (videoId: string, title: string) => {
    setSelectedVideo({ id: videoId, title });
  };

  return (
    <>
      <section id="stories" className="py-20 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">
              Featured <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Stories</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real voices, real experiences. Explore stories that inspire, challenge, and empower.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {stories.map((story) => (
              <Card key={story.id} className="border-0 shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className="relative overflow-hidden h-64 cursor-pointer" onClick={() => handlePlayVideo(story.videoId, story.title)}>
                  <img
                    src={story.thumbnail}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-8 h-8 text-purple-600 ml-1" fill="currentColor" />
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-white/90 text-purple-700 hover:bg-white border-0">
                      {story.category}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-white text-sm mb-1">{story.author}</div>
                    <div className="text-white/80 text-xs">{story.duration}</div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl mb-3">{story.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{story.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => handleLike(story.id)}
                        className="flex items-center gap-1 hover:text-purple-600 transition-colors"
                      >
                        <Heart className="w-4 h-4" />
                        {story.likes.toLocaleString()}
                      </button>
                      <button 
                        onClick={() => handleComment(story.id)}
                        className="flex items-center gap-1 hover:text-purple-600 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        {story.comments}
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button 
              size="lg" 
              variant="outline" 
              className="border-purple-200 hover:border-purple-400"
              onClick={() => toast.info('More stories coming soon!')}
            >
              Explore All Stories
            </Button>
          </div>
        </div>
      </section>

      {selectedVideo && (
        <VideoDialog
          open={!!selectedVideo}
          onOpenChange={() => setSelectedVideo(null)}
          videoId={selectedVideo.id}
          title={selectedVideo.title}
        />
      )}
    </>
  );
}
