import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { Story } from '@/data/posts';

interface StoriesRowProps {
  stories: Story[];
  title: string;
}

export const StoriesRow = ({ stories, title }: StoriesRowProps) => {
  if (stories.length === 0) return null;

  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-foreground mb-3">{title}</h2>
      <div className="flex space-x-3 overflow-x-auto pb-2">
        {stories.map((story) => (
          <Card key={story.id} className="flex-shrink-0 relative overflow-hidden cursor-pointer hover:scale-105 transition-smooth">
            <div className="relative w-20 h-28 sm:w-24 sm:h-32">
              <img
                src={story.image}
                alt={`${story.userName}'s story`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              
              {/* Avatar */}
              <div className="absolute top-2 left-2">
                <Avatar className="w-8 h-8 border-2 border-primary">
                  <AvatarImage src={story.userAvatar} alt={story.userName} />
                  <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                    {story.userName.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
              </div>

              {/* Username */}
              <div className="absolute bottom-2 left-2 right-2">
                <span className="text-white text-xs font-medium leading-tight block">
                  {story.userName.split(' ')[0]}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};