import { Header } from "@/components/Header";
import { useNavigate } from "react-router-dom";
import { OrderCard } from "@/components/OrderCard";
import { useEffect, useState } from "react";

type OrderHistory = {
  id: string;
  title: string;
  price: number;
  distance: number;
  category: "food" | "groceries" | "medicines" | "others";
  description: string;
  imageUrl: string;
  date: string;
};

const OrderHistory = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<OrderHistory[]>([]);

  useEffect(() => {
    // In a real application, this would fetch from your backend
    // For demo purposes, we'll use mock data
    const mockOrders = [
      {
        id: "1",
        title: "Pizza Margherita",
        price: 15.99,
        distance: 0.8,
        category: "food" as const,
        description: "Classic Italian pizza with tomato sauce and mozzarella",
        imageUrl: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&h=500&fit=crop",
        date: "2024-02-20"
      },
      {
        id: "2",
        title: "Groceries Bundle",
        price: 45.99,
        distance: 1.2,
        category: "groceries" as const,
        description: "Weekly groceries including fresh vegetables and fruits",
        imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&h=500&fit=crop",
        date: "2024-02-19"
      }
    ];
    setOrders(mockOrders);
    console.log("Loaded order history:", mockOrders);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        showBackButton={true}
        showCommunityOrders={false}
        onBackClick={() => navigate(-1)}
        onHomeClick={() => navigate("/")}
      />
      <main className="container py-6">
        <h2 className="text-2xl font-semibold mb-6">Order History</h2>
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="relative">
              <div className="absolute top-4 right-24 text-sm text-gray-500">
                Ordered on: {new Date(order.date).toLocaleDateString()}
              </div>
              <OrderCard {...order} />
            </div>
          ))}
          {orders.length === 0 && (
            <p className="text-center text-gray-500 py-8">No orders found</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default OrderHistory;