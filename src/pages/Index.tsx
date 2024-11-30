import { useState } from "react";
import { CategoryButton } from "@/components/CategoryButton";
import { OrderCard } from "@/components/OrderCard";
import { Header } from "@/components/Header";
import { categoryItems, communityOrders } from "@/data/items";
import { ChatBox } from "@/components/ChatBox";

type Category = "food" | "groceries" | "medicines" | "others";

const Index = () => {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [showCommunityOrders, setShowCommunityOrders] = useState(false);

  const getItemsToDisplay = () => {
    if (showCommunityOrders) {
      return communityOrders;
    }
    if (!activeCategory) return [];
    return categoryItems[activeCategory] || [];
  };

  const handleHomeClick = () => {
    setShowCommunityOrders(!showCommunityOrders);
    setActiveCategory(null);
  };

  const handleBack = () => {
    if (showCommunityOrders) {
      setShowCommunityOrders(false);
    } else if (activeCategory) {
      setActiveCategory(null);
    }
  };

  const showBackButton = showCommunityOrders || activeCategory !== null;

  return (
    <div 
      className="min-h-screen bg-gray-50 relative" 
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1721322800607-8c38375eef04')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
      <div className="relative z-10">
        <Header 
          showBackButton={showBackButton}
          showCommunityOrders={showCommunityOrders}
          onBackClick={handleBack}
          onHomeClick={handleHomeClick}
        />

        <main className="container py-6">
          {!showCommunityOrders && (
            <div className="grid grid-cols-4 gap-4 mb-8">
              {(["food", "groceries", "medicines", "others"] as Category[]).map((category) => (
                <CategoryButton
                  key={category}
                  category={category}
                  label={category.charAt(0).toUpperCase() + category.slice(1)}
                  active={activeCategory === category}
                  onClick={() => setActiveCategory(category === activeCategory ? null : category)}
                />
              ))}
            </div>
          )}

          {showCommunityOrders && (
            <h2 className="text-xl font-semibold mb-6">Community Delivery Requests</h2>
          )}

          <div className="space-y-4">
            {getItemsToDisplay().map((item) => (
              <OrderCard 
                key={item.id} 
                {...item} 
                isCommunityRequest={showCommunityOrders}
              />
            ))}
          </div>
        </main>
        
        <ChatBox />
      </div>
    </div>
  );
};

export default Index;