import { useState } from "react";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/SearchBar";
import { CategoryButton } from "@/components/CategoryButton";
import { OrderCard } from "@/components/OrderCard";

type Category = "food" | "groceries" | "medicines" | "others";

const Index = () => {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  // Simulated orders data - in real app, this would come from Firebase
  const orders = [
    {
      id: 1,
      title: "Grocery Shopping",
      price: 25,
      distance: 1.2,
      category: "groceries" as Category,
      description: "Need help getting basic groceries from the local store",
    },
    {
      id: 2,
      title: "Pizza Delivery",
      price: 15,
      distance: 0.8,
      category: "food" as Category,
      description: "Pick up my pizza order from Domino's",
    },
  ];

  const filteredOrders = activeCategory
    ? orders.filter((order) => order.category === activeCategory)
    : orders;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-primary">NEAR-ME</h1>
            <Button variant="ghost" size="icon">
              <Home className="h-5 w-5" />
            </Button>
          </div>
          <SearchBar />
        </div>
      </header>

      <main className="container py-6">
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

        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <OrderCard key={order.id} {...order} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Index;