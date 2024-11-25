import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { useToast } from "./ui/use-toast";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || '');

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  orderId: string;
}

export const PaymentModal = ({ isOpen, onClose, amount, orderId }: PaymentModalProps) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      const stripe = await stripePromise;
      if (!stripe) throw new Error('Stripe failed to initialize');

      // In a real application, you would make an API call to your backend to create a payment intent
      // For demo purposes, we'll simulate a successful payment
      console.log(`Processing payment for order ${orderId} with amount ₹${amount}`);
      
      setTimeout(() => {
        toast({
          title: "Payment Successful!",
          description: `Payment of ₹${amount} processed successfully.`,
          duration: 5000,
        });
        setIsProcessing(false);
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Payment error:', error);
      toast({
        variant: "destructive",
        title: "Payment Failed",
        description: "There was an error processing your payment.",
      });
      setIsProcessing(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Complete Payment</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <p className="text-sm font-medium">Order ID: {orderId}</p>
            <p className="text-2xl font-bold">₹{amount}</p>
          </div>
          <Button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full"
          >
            {isProcessing ? "Processing..." : "Pay Now"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};