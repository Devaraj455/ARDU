import { Heart, MessageCircle, Share } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Post } from '@/data/posts';

interface PostCardProps {
  post: Post;
  onLike?: (postId: string) => void;
  onComment?: (postId: string) => void;
}

export const PostCard = ({ post, onLike, onComment }: PostCardProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card className="card-community p-0 overflow-hidden">
      {/* Header */}
      <div className="p-4 pb-3">
        <div className="flex items-center space-x-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={post.userAvatar} alt={post.userName} />
            <AvatarFallback>
              {post.userName.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold text-foreground">{post.userName}</h3>
              {post.userRole === 'admin' && (
                <span className="px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full font-medium">
                  Admin
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              {post.autoNumber && <span>Auto #{post.autoNumber}</span>}
              <span>•</span>
              <span>{formatDate(post.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Caption */}
      <div className="px-4 pb-3">
        <p className="text-foreground leading-relaxed">{post.caption}</p>
      </div>

      {/* Image */}
      <div className="relative">
        <img
          src={post.image}
          alt="Post content"
          className="w-full h-64 sm:h-80 object-cover"
        />
      </div>

      {/* Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onLike?.(post.id)}
              className="flex items-center space-x-2 text-muted-foreground hover:text-destructive transition-smooth"
            >
              <Heart className="w-5 h-5" />
              <span>{post.likes}</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onComment?.(post.id)}
              className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-smooth"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{post.comments.length}</span>
            </Button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-primary transition-smooth"
          >
            <Share className="w-5 h-5" />
          </Button>
        </div>

        {/* Comments Preview */}
        {post.comments.length > 0 && (
          <div className="space-y-2">
            {post.comments.slice(0, 2).map((comment) => (
              <div key={comment.id} className="flex space-x-2">
                <span className="font-medium text-foreground text-sm">
                  {comment.userName}:
                </span>
                <span className="text-foreground text-sm">{comment.text}</span>
              </div>
            ))}
            {post.comments.length > 2 && (
              <button
                onClick={() => onComment?.(post.id)}
                className="text-primary text-sm hover:underline"
              >
                View all {post.comments.length} comments
              </button>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};