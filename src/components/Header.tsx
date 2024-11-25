import { Home, ArrowLeft, LogOut, History, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/SearchBar";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { useState } from "react";
import { CartModal } from "./CartModal";
import { useCart } from "@/contexts/CartContext";

type HeaderProps = {
  showBackButton: boolean;
  showCommunityOrders: boolean;
  onBackClick: () => void;
  onHomeClick: () => void;
};

export const Header = ({ 
  showBackButton, 
  showCommunityOrders, 
  onBackClick, 
  onHomeClick 
}: HeaderProps) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showCart, setShowCart] = useState(false);
  const { items } = useCart();

  const handleLogout = async () => {
    try {
      await logout();
      console.log("User logged out successfully");
      toast({
        title: "Logged out",
        description: "You have been successfully logged out",
      });
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to log out",
      });
    }
  };

  const handleOrderHistory = () => {
    console.log("Navigating to order history");
    navigate("/order-history");
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="container py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {showBackButton && (
              <Button
                variant="ghost"
                size="icon"
                onClick={onBackClick}
                className="mr-2"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
            )}
            <h1 className="text-2xl font-bold text-primary">NEAR-ME</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={onHomeClick}
              className={showCommunityOrders ? "bg-primary/10" : ""}
            >
              <Home className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleOrderHistory}
              className="ml-2"
            >
              <History className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowCart(true)}
              className="ml-2 relative"
            >
              <ShoppingCart className="h-5 w-5" />
              {items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              className="ml-2"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
        <SearchBar />
      </div>
      <CartModal isOpen={showCart} onClose={() => setShowCart(false)} />
    </header>
  );
};
