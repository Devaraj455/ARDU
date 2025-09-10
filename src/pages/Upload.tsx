import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Upload as UploadIcon, Image, Video, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Upload = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    type: '',
    caption: '',
    file: null as File | null
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.type || !formData.caption || !formData.file) {
      toast({
        title: "Missing information",
        description: "Please fill in all fields and select a file.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate upload process
    setTimeout(() => {
      toast({
        title: "Upload successful!",
        description: "Your content has been submitted for admin approval.",
      });
      setFormData({ type: '', caption: '', file: null });
      setIsLoading(false);
    }, 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select a file smaller than 10MB.",
          variant: "destructive",
        });
        return;
      }
      setFormData(prev => ({ ...prev, file }));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Share Your Story 📸
          </h1>
          <p className="text-muted-foreground">
            Upload content to share with the auto drivers community
          </p>
        </div>

        {/* Upload Form */}
        <Card className="card-community">
          <CardHeader>
            <CardTitle>Create Post or Story</CardTitle>
            <CardDescription>
              Share your experiences, updates, or important information with fellow drivers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Content Type Selection */}
              <div className="space-y-2">
                <Label htmlFor="type">Content Type</Label>
                <Select 
                  value={formData.type} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select content type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="post">
                      <div className="flex items-center space-x-2">
                        <Image className="w-4 h-4" />
                        <span>Post - Permanent content in community feed</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="story">
                      <div className="flex items-center space-x-2">
                        <Video className="w-4 h-4" />
                        <span>Story - Quick update, visible for 24 hours</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Caption */}
              <div className="space-y-2">
                <Label htmlFor="caption">Caption</Label>
                <Textarea
                  id="caption"
                  placeholder="Share your thoughts, experiences, or important updates..."
                  value={formData.caption}
                  onChange={(e) => setFormData(prev => ({ ...prev, caption: e.target.value }))}
                  rows={4}
                  maxLength={500}
                />
                <div className="text-right text-xs text-muted-foreground">
                  {formData.caption.length}/500 characters
                </div>
              </div>

              {/* File Upload */}
              <div className="space-y-2">
                <Label htmlFor="file">Image or Video</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-smooth">
                  <Input
                    id="file"
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <label htmlFor="file" className="cursor-pointer">
                    <div className="space-y-2">
                      <UploadIcon className="w-8 h-8 mx-auto text-muted-foreground" />
                      <div>
                        <p className="text-foreground font-medium">
                          {formData.file ? formData.file.name : 'Click to upload file'}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          PNG, JPG, MP4 up to 10MB
                        </p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Approval Notice */}
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-warning mt-0.5" />
                  <div>
                    <h4 className="text-warning font-medium mb-1">Pending Admin Approval</h4>
                    <p className="text-warning/80 text-sm">
                      All content is reviewed by admins before being visible to the community. 
                      This helps maintain quality and community guidelines.
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full btn-gold"
                disabled={isLoading || !formData.type || !formData.caption || !formData.file}
              >
                {isLoading ? 'Uploading...' : 'Submit for Approval'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Guidelines */}
        <Card className="card-community mt-6 p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Content Guidelines</h3>
          <div className="space-y-3 text-muted-foreground">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
              <span>Share genuine experiences and community-relevant content</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
              <span>Keep language respectful and professional</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
              <span>Focus on auto driver community issues and updates</span>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
              <span>Avoid spam, promotional, or irrelevant content</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Upload;