import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Bell, Calendar, Heart, MessageSquare, Edit, LogOut } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Profile = () => {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('posts');

  if (!user) return null;

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged out successfully",
      description: "You have been logged out of your account.",
    });
  };

  const notifications = [
    {
      id: '1',
      type: 'membership',
      message: 'Membership expires Sept 30, 2025',
      icon: Calendar,
      variant: 'warning' as const
    },
    {
      id: '2',
      type: 'likes',
      message: '12 new likes on your posts',
      icon: Heart,
      variant: 'success' as const
    },
    {
      id: '3',
      type: 'comments',
      message: '3 new comment requests',
      icon: MessageSquare,
      variant: 'default' as const
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Notifications Bar */}
        <Card className="card-community p-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-foreground flex items-center">
              <Bell className="w-5 h-5 mr-2" />
              Notifications
            </h2>
          </div>
          <div className="space-y-2">
            {notifications.map((notification) => {
              const IconComponent = notification.icon;
              return (
                <div key={notification.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted/50 transition-smooth">
                  <div className={`p-1.5 rounded-full ${
                    notification.variant === 'warning' ? 'bg-warning/10' :
                    notification.variant === 'success' ? 'bg-success/10' : 'bg-primary/10'
                  }`}>
                    <IconComponent className={`w-4 h-4 ${
                      notification.variant === 'warning' ? 'text-warning' :
                      notification.variant === 'success' ? 'text-success' : 'text-primary'
                    }`} />
                  </div>
                  <span className="text-foreground text-sm">{notification.message}</span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Profile Header */}
        <Card className="card-community p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Avatar className="w-20 h-20">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="text-xl">
                {user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-2xl font-bold text-foreground">{user.name}</h1>
                {user.role === 'admin' && (
                  <Badge className="bg-primary text-primary-foreground">Admin</Badge>
                )}
              </div>
              {user.autoNumber && (
                <p className="text-muted-foreground mb-2">Auto #{user.autoNumber}</p>
              )}
              <p className="text-foreground">{user.bio || 'No bio available'}</p>
            </div>

            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="flex items-center space-x-2">
                <Edit className="w-4 h-4" />
                <span>Edit Profile</span>
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleLogout}
                className="flex items-center space-x-2 text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </Card>

        {/* Profile Tabs */}
        <Card className="card-community">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <div className="border-b border-border px-6 pt-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="posts">Posts</TabsTrigger>
                <TabsTrigger value="stories">Stories</TabsTrigger>
                <TabsTrigger value="about">About</TabsTrigger>
              </TabsList>
            </div>

            <div className="p-6">
              <TabsContent value="posts" className="mt-0">
                <div className="text-center py-12">
                  <h3 className="text-lg font-semibold text-foreground mb-2">No Posts Yet</h3>
                  <p className="text-muted-foreground">
                    Start sharing your experiences with the community!
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="stories" className="mt-0">
                <div className="text-center py-12">
                  <h3 className="text-lg font-semibold text-foreground mb-2">No Stories Yet</h3>
                  <p className="text-muted-foreground">
                    Share quick updates and moments from your day!
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="about" className="mt-0">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">Profile Information</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between py-2 border-b border-border">
                        <span className="text-muted-foreground">Name</span>
                        <span className="text-foreground">{user.name}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-border">
                        <span className="text-muted-foreground">Email</span>
                        <span className="text-foreground">{user.email}</span>
                      </div>
                      {user.autoNumber && (
                        <div className="flex justify-between py-2 border-b border-border">
                          <span className="text-muted-foreground">Auto Number</span>
                          <span className="text-foreground">{user.autoNumber}</span>
                        </div>
                      )}
                      <div className="flex justify-between py-2 border-b border-border">
                        <span className="text-muted-foreground">Role</span>
                        <span className="text-foreground capitalize">{user.role}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">Community Stats</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <Card className="p-4 text-center">
                        <p className="text-2xl font-bold text-primary">0</p>
                        <p className="text-sm text-muted-foreground">Posts</p>
                      </Card>
                      <Card className="p-4 text-center">
                        <p className="text-2xl font-bold text-primary">0</p>
                        <p className="text-sm text-muted-foreground">Stories</p>
                      </Card>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </Card>
      </div>
    </div>
  );
};

export default Profile;