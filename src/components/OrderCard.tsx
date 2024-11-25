import { MapPin } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { useToast } from "./ui/use-toast";

type OrderCardProps = {
  title: string;
  price: number;
  distance: number;
  category: "food" | "groceries" | "medicines" | "others";
  description: string;
};

export const OrderCard = ({ title, price, distance, category, description }: OrderCardProps) => {
  const { toast } = useToast();

  const handleOrder = () => {
    console.log(`Ordering ${title} from category ${category}`);
    toast({
      title: "Order Placed!",
      description: `Your order for ${title} has been placed successfully.`,
      duration: 3000,
    });
  };

  return (
    <Card className="p-4 hover:shadow-lg transition-shadow animate-fade-in">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
        <span className="font-bold text-primary">${price}</span>
      </div>
      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center text-sm text-gray-500">
          <MapPin size={16} className="mr-1" />
          <span>{distance}km away</span>
        </div>
        <Button 
          onClick={handleOrder}
          size="sm"
          className="ml-4"
        >
          Order Now
        </Button>
      </div>
    </Card>
  );
};