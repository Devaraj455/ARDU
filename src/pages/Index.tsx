// Update this page (the content is just a fallback if you fail to update the page)

import { StoriesRow } from '@/components/Stories/StoriesRow';
import { PostCard } from '@/components/Posts/PostCard';
import { useAuth } from '@/contexts/AuthContext';
import { adminPosts, adminStories } from '@/data/posts';
import { Card } from '@/components/ui/card';
import { Users, Calendar, TrendingUp } from 'lucide-react';

const Index = () => {
  const { user } = useAuth();

  const handleLike = (postId: string) => {
    console.log('Liked post:', postId);
    // TODO: Implement like functionality
  };

  const handleComment = (postId: string) => {
    console.log('Comment on post:', postId);
    // TODO: Implement comment functionality
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome back, {user?.name}! 👋
          </h1>
          <p className="text-muted-foreground">
            Stay updated with the latest announcements and community news
          </p>
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card className="card-community p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">12,540+</p>
                <p className="text-sm text-muted-foreground">Total Members</p>
              </div>
            </div>
          </Card>

          <Card className="card-community p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-success/10 rounded-lg">
                <TrendingUp className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">8,900+</p>
                <p className="text-sm text-muted-foreground">Active Monthly</p>
              </div>
            </div>
          </Card>

          <Card className="card-community p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-warning/10 rounded-lg">
                <Calendar className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">1 Year</p>
                <p className="text-sm text-muted-foreground">Since Launch</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Stories */}
        <StoriesRow stories={adminStories} title="📰 Latest Updates" />

        {/* Admin Posts */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Official Announcements</h2>
            <div className="px-3 py-1 bg-primary/10 rounded-full">
              <span className="text-primary text-sm font-medium">Admin Only</span>
            </div>
          </div>

          {adminPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={handleLike}
              onComment={handleComment}
            />
          ))}
        </div>

        {/* About Section */}
        <Card className="card-community p-6 mt-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">About Our Community</h3>
          <div className="space-y-4 text-muted-foreground">
            <p>
              We are a community-first platform for auto drivers to share, unite, and empower each other.
              Our community was founded to give auto drivers a digital voice and fight for fair rides, safety, and dignity.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Founded in 2024 to serve the community</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>12,540+ drivers joined our movement</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Fighting for zero commission rides</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Building unity through technology</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Index;
