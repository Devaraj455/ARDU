import { StoriesRow } from '@/components/Stories/StoriesRow';
import { PostCard } from '@/components/Posts/PostCard';
import { useAuth } from '@/contexts/AuthContext';
import { memberPosts, memberStories } from '@/data/posts';
import { Card } from '@/components/ui/card';

const Members = () => {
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
            Community Feed 🚗
          </h1>
          <p className="text-muted-foreground">
            Stories and updates from fellow auto drivers in our community
          </p>
        </div>

        {/* Member Stories */}
        <StoriesRow stories={memberStories} title="📱 Member Stories" />

        {/* Community Posts */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground">Community Posts</h2>
            <div className="px-3 py-1 bg-success/10 rounded-full">
              <span className="text-success text-sm font-medium">Approved Content</span>
            </div>
          </div>

          {memberPosts.length > 0 ? (
            memberPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onLike={handleLike}
                onComment={handleComment}
              />
            ))
          ) : (
            <Card className="card-community p-8 text-center">
              <h3 className="text-lg font-semibold text-foreground mb-2">No Posts Yet</h3>
              <p className="text-muted-foreground mb-4">
                Be the first to share your story with the community!
              </p>
            </Card>
          )}
        </div>

        {/* Community Guidelines */}
        <Card className="card-community p-6 mt-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">Community Guidelines</h3>
          <div className="space-y-3 text-muted-foreground">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
              <span>All posts are reviewed by admins before going live</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
              <span>Share genuine experiences and support fellow drivers</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
              <span>Keep discussions respectful and community-focused</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
              <span>Report issues that affect the auto driver community</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Members;