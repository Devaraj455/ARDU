import { Home, Users, Plus, MessageSquare } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import GoogleTranslate from "@/components/GoogleTranslate";


export const MainNav = () => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-card border-b border-border">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
<div className="w-full h-8 bg-primary rounded-lg flex items-center justify-center">
  <span className="text-primary-foreground font-bold text-sm">ARDU</span>
</div>
            <span className="text-lg font-bold text-foreground"></span>
          </div>

          {/* Navigation Items */}
          <div className="flex items-center space-x-1">
            <Link to="/">
              <Button
                variant={isActive("/") ? "default" : "ghost"}
                size="sm"
                className="flex items-center space-x-2"
              >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </Button>
            </Link>

            <Link to="/members">
              <Button
                variant={isActive("/members") ? "default" : "ghost"}
                size="sm"
                className="flex items-center space-x-2"
              >
                <Users className="w-4 h-4" />
                <span className="hidden sm:inline">Members</span>
              </Button>
            </Link>

            <Link to="/upload">
              <Button
                variant={isActive("/upload") ? "default" : "ghost"}
                size="sm"
                className="flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Upload</span>
              </Button>
            </Link>

            {user.role === "admin" && (
              <Link to="/admin">
                <Button
                  variant={isActive("/admin") ? "default" : "ghost"}
                  size="sm"
                  className="flex items-center space-x-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span className="hidden sm:inline">Admin</span>
                </Button>
              </Link>
            )}

            <Link to="/profile">
              <Button
                variant={isActive("/profile") ? "default" : "ghost"}
                size="sm"
                className="flex items-center space-x-2"
              >
                <Avatar className="w-6 h-6">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="text-xs">
                    {user.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden sm:inline">{user.name}</span>
              </Button>
            </Link>

            {/* Language Selector */}
            <div className="ml-3 flex items-center">
              <GoogleTranslate />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
