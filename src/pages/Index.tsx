import { useState } from "react";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/SearchBar";
import { CategoryButton } from "@/components/CategoryButton";
import { OrderCard } from "@/components/OrderCard";

type Category = "food" | "groceries" | "medicines" | "others";

  const categoryItems = {
    food: [
      {
        id: 1,
        title: "Pizza Margherita",
        price: 15.99,
        distance: 0.8,
        category: "food" as Category,
        description: "Classic Italian pizza with tomato sauce and mozzarella",
      },
      {
        id: 2,
        title: "Chicken Burger",
        price: 12.99,
        distance: 1.2,
        category: "food" as Category,
        description: "Grilled chicken burger with fresh vegetables",
      },
      {
        id: 3,
        title: "Sushi Roll Set",
        price: 24.99,
        distance: 1.5,
        category: "food" as Category,
        description: "Assorted sushi rolls with wasabi and soy sauce",
      },
    ],
    groceries: [
      {
        id: 4,
        title: "Fresh Vegetables Pack",
        price: 19.99,
        distance: 0.5,
        category: "groceries" as Category,
        description: "Assorted fresh vegetables including tomatoes, lettuce, and carrots",
      },
      {
        id: 5,
        title: "Milk and Bread Bundle",
        price: 8.99,
        distance: 0.7,
        category: "groceries" as Category,
        description: "Fresh milk and whole grain bread",
      },
      {
        id: 6,
        title: "Fruits Basket",
        price: 25.99,
        distance: 1.0,
        category: "groceries" as Category,
        description: "Seasonal fruits selection including apples, oranges, and bananas",
      },
    ],
    medicines: [
      {
        id: 7,
        title: "Cold & Flu Medicine",
        price: 12.99,
        distance: 0.3,
        category: "medicines" as Category,
        description: "Over-the-counter medicine for cold and flu symptoms",
      },
      {
        id: 8,
        title: "First Aid Kit",
        price: 29.99,
        distance: 0.6,
        category: "medicines" as Category,
        description: "Basic first aid supplies and bandages",
      },
      {
        id: 9,
        title: "Pain Relief Tablets",
        price: 8.99,
        distance: 0.9,
        category: "medicines" as Category,
        description: "Generic pain relief medication",
      },
    ],
    others: [
      {
        id: 10,
        title: "Document Delivery",
        price: 15,
        distance: 1.2,
        category: "others" as Category,
        description: "Express document delivery service",
      },
    ],
  };

  const communityOrders = [
    {
      id: 101,
      title: "Grocery Shopping Help",
      price: 20,
      distance: 0.5,
      category: "groceries" as Category,
      description: "Need help picking up groceries for elderly neighbor",
    },
    {
      id: 102,
      title: "Medicine Delivery",
      price: 15,
      distance: 0.8,
      category: "medicines" as Category,
      description: "Pick up prescription from pharmacy for someone with mobility issues",
    },
    {
      id: 103,
      title: "Food Delivery Request",
      price: 18,
      distance: 1.2,
      category: "food" as Category,
      description: "Help deliver dinner to a busy family",
    },
  ];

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
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              {showBackButton && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleBack}
                  className="mr-2"
                >
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              )}
              <h1 className="text-2xl font-bold text-primary">NEAR-ME</h1>
            </div>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={handleHomeClick}
              className={showCommunityOrders ? "bg-primary/10" : ""}
            >
              <Home className="h-5 w-5" />
            </Button>
          </div>
          <SearchBar />
        </div>
      </header>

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
    </div>
  );
};

export default Index;
