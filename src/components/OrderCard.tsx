import { MapPin } from "lucide-react";
import { Card } from "./ui/card";

type OrderCardProps = {
  title: string;
  price: number;
  distance: number;
  category: "food" | "groceries" | "medicines" | "others";
  description: string;
};

export const OrderCard = ({ title, price, distance, category, description }: OrderCardProps) => {
  return (
    <Card className="p-4 hover:shadow-lg transition-shadow animate-fade-in">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
        <span className="font-bold text-primary">${price}</span>
      </div>
      <div className="flex items-center mt-2 text-sm text-gray-500">
        <MapPin size={16} className="mr-1" />
        <span>{distance}km away</span>
      </div>
    </Card>
  );
};