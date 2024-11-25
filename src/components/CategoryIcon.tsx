import { UtensilsCrossed, ShoppingCart, Stethoscope, Package } from "lucide-react";

type CategoryIconProps = {
  category: "food" | "groceries" | "medicines" | "others";
  size?: number;
};

export const CategoryIcon = ({ category, size = 24 }: CategoryIconProps) => {
  const icons = {
    food: UtensilsCrossed,
    groceries: ShoppingCart,
    medicines: Stethoscope,
    others: Package,
  };

  const Icon = icons[category];
  return <Icon size={size} />;
};