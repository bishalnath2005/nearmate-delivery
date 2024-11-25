import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { useCart } from "@/contexts/CartContext";
import { X } from "lucide-react";
import { useState } from "react";
import { PaymentModal } from "./PaymentModal";

type CartModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export const CartModal = ({ isOpen, onClose }: CartModalProps) => {
  const { items, removeFromCart, totalPrice, clearCart } = useCart();
  const [showPayment, setShowPayment] = useState(false);
  const [orderId, setOrderId] = useState("");

  const handleCheckout = () => {
    const newOrderId = `ORDER-${Math.random().toString(36).substr(2, 9)}`;
    setOrderId(newOrderId);
    setShowPayment(true);
    console.log("Proceeding to checkout with items:", items);
  };

  const handlePaymentComplete = () => {
    clearCart();
    onClose();
    console.log("Payment completed, cart cleared");
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Shopping Cart</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 max-h-[60vh] overflow-y-auto">
            {items.length === 0 ? (
              <p className="text-center text-gray-500 py-4">Your cart is empty</p>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex justify-between items-center p-2 border rounded">
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-gray-600">₹{Math.round(item.price * 83)}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
          {items.length > 0 && (
            <div className="mt-4 space-y-4">
              <div className="flex justify-between font-semibold">
                <span>Total:</span>
                <span>₹{Math.round(totalPrice * 83)}</span>
              </div>
              <Button className="w-full" onClick={handleCheckout}>
                Checkout
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
      <PaymentModal
        isOpen={showPayment}
        onClose={() => {
          setShowPayment(false);
          handlePaymentComplete();
        }}
        amount={Math.round(totalPrice * 83)}
        orderId={orderId}
      />
    </>
  );
};