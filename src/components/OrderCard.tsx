import { MapPin } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { useToast } from "./ui/use-toast";
import { useState } from "react";
import { PaymentModal } from "./PaymentModal";

type OrderCardProps = {
  title: string;
  price: number;
  distance: number;
  category: "food" | "groceries" | "medicines" | "others";
  description: string;
  imageUrl: string;
  isCommunityRequest?: boolean;
};

export const OrderCard = ({ 
  title, 
  price, 
  distance, 
  category, 
  description,
  imageUrl,
  isCommunityRequest = false 
}: OrderCardProps) => {
  const { toast } = useToast();
  const [showPayment, setShowPayment] = useState(false);
  const [orderId, setOrderId] = useState("");

  const priceInRupees = Math.round(price * 83);

  const handleOrder = () => {
    const newOrderId = `ORDER-${Math.random().toString(36).substr(2, 9)}`;
    setOrderId(newOrderId);
    console.log(`Ordering ${title} from category ${category}`);
    toast({
      title: "Order Placed!",
      description: `Your order for ${title} has been placed successfully.`,
      duration: 3000,
    });
    setShowPayment(true);
  };

  const handleAccept = () => {
    console.log(`Accepting community request: ${title}`);
    toast({
      title: "Request Accepted!",
      description: `You have accepted to help with: ${title}`,
      duration: 3000,
    });
  };

  const handleReject = () => {
    console.log(`Rejecting community request: ${title}`);
    toast({
      title: "Request Rejected",
      description: `You have declined to help with: ${title}`,
      duration: 3000,
    });
  };

  return (
    <>
      <Card className="p-4 hover:shadow-lg transition-shadow animate-fade-in">
        <div className="flex gap-4">
          <img 
            src={imageUrl} 
            alt={title}
            className="w-24 h-24 object-cover rounded-lg"
          />
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg">{title}</h3>
                <p className="text-sm text-gray-600">{description}</p>
              </div>
              <span className="font-bold text-primary">₹{priceInRupees}</span>
            </div>
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center text-sm text-gray-500">
                <MapPin size={16} className="mr-1" />
                <span>{distance}km away</span>
              </div>
              {isCommunityRequest ? (
                <div className="flex gap-2">
                  <Button 
                    onClick={handleAccept}
                    size="sm"
                    variant="default"
                    className="bg-green-500 hover:bg-green-600"
                  >
                    Accept
                  </Button>
                  <Button 
                    onClick={handleReject}
                    size="sm"
                    variant="destructive"
                  >
                    Reject
                  </Button>
                </div>
              ) : (
                <Button 
                  onClick={handleOrder}
                  size="sm"
                  className="ml-4"
                >
                  Order Now
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
      <PaymentModal
        isOpen={showPayment}
        onClose={() => setShowPayment(false)}
        amount={priceInRupees}
        orderId={orderId}
      />
    </>
  );
};