import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CheckCircle, XCircle, Clock, MessageSquare, Users, Upload as UploadIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { pendingPosts, adminPosts } from '@/data/posts';

const Admin = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('pending');

  if (user?.role !== 'admin') {
    return <div>Access denied</div>;
  }

  const handleApprove = (postId: string) => {
    toast({
      title: "Post approved",
      description: "The post has been approved and is now visible to members.",
    });
  };

  const handleReject = (postId: string) => {
    toast({
      title: "Post rejected",
      description: "The post has been rejected and removed from the queue.",
      variant: "destructive",
    });
  };

  const stats = {
    totalMembers: 12540,
    activeMembers: 8900,
    pendingApprovals: pendingPosts.length,
    totalPosts: adminPosts.length + pendingPosts.length
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Admin Dashboard 👑
          </h1>
          <p className="text-muted-foreground">
            Manage community content and oversee platform activities
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="card-community p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.totalMembers.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Total Members</p>
              </div>
            </div>
          </Card>

          <Card className="card-community p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-success/10 rounded-lg">
                <Users className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.activeMembers.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Active Monthly</p>
              </div>
            </div>
          </Card>

          <Card className="card-community p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-warning/10 rounded-lg">
                <Clock className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.pendingApprovals}</p>
                <p className="text-sm text-muted-foreground">Pending Approvals</p>
              </div>
            </div>
          </Card>

          <Card className="card-community p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <UploadIcon className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.totalPosts}</p>
                <p className="text-sm text-muted-foreground">Total Posts</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Content Management */}
        <Card className="card-community">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <div className="border-b border-border px-6 pt-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="pending" className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>Pending ({pendingPosts.length})</span>
                </TabsTrigger>
                <TabsTrigger value="approved">Approved</TabsTrigger>
                <TabsTrigger value="chat">Member Chat</TabsTrigger>
              </TabsList>
            </div>

            <div className="p-6">
              <TabsContent value="pending" className="mt-0">
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-foreground">Content Awaiting Approval</h3>
                  
                  {pendingPosts.length > 0 ? (
                    <div className="space-y-4">
                      {pendingPosts.map((post) => (
                        <Card key={post.id} className="p-4">
                          <div className="flex items-start space-x-4">
                            <Avatar className="w-10 h-10">
                              <AvatarImage src={post.userAvatar} alt={post.userName} />
                              <AvatarFallback>
                                {post.userName.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <h4 className="font-semibold text-foreground">{post.userName}</h4>
                                {post.autoNumber && (
                                  <span className="text-xs text-muted-foreground">Auto #{post.autoNumber}</span>
                                )}
                                <Badge variant="secondary" className="text-xs">
                                  <Clock className="w-3 h-3 mr-1" />
                                  Pending
                                </Badge>
                              </div>
                              
                              <p className="text-foreground mb-3 leading-relaxed">
                                {post.caption}
                              </p>
                              
                              <div className="flex space-x-2">
                                <Button
                                  onClick={() => handleApprove(post.id)}
                                  size="sm"
                                  className="bg-success text-success-foreground hover:bg-success/90"
                                >
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  Approve
                                </Button>
                                <Button
                                  onClick={() => handleReject(post.id)}
                                  size="sm"
                                  variant="destructive"
                                >
                                  <XCircle className="w-4 h-4 mr-2" />
                                  Reject
                                </Button>
                              </div>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <CheckCircle className="w-12 h-12 mx-auto text-success mb-4" />
                      <h3 className="text-lg font-semibold text-foreground mb-2">All Caught Up!</h3>
                      <p className="text-muted-foreground">
                        No pending content to review at the moment.
                      </p>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="approved" className="mt-0">
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-foreground">Approved Content</h3>
                  
                  <div className="space-y-4">
                    {adminPosts.map((post) => (
                      <Card key={post.id} className="p-4">
                        <div className="flex items-start space-x-4">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={post.userAvatar} alt={post.userName} />
                            <AvatarFallback>
                              {post.userName.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <h4 className="font-semibold text-foreground">{post.userName}</h4>
                              <Badge className="bg-primary text-primary-foreground text-xs">
                                Admin
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Approved
                              </Badge>
                            </div>
                            
                            <p className="text-foreground mb-3 leading-relaxed">
                              {post.caption}
                            </p>
                            
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <span>{post.likes} likes</span>
                              <span>{post.comments.length} comments</span>
                              <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="chat" className="mt-0">
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-foreground">Member Communications</h3>
                  
                  <div className="text-center py-12">
                    <MessageSquare className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">No Active Chats</h3>
                    <p className="text-muted-foreground">
                      When members contact you, their messages will appear here.
                    </p>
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

export default Admin;