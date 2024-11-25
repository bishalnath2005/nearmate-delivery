import { Button } from "./ui/button";
import { CategoryIcon } from "./CategoryIcon";

type CategoryButtonProps = {
  category: "food" | "groceries" | "medicines" | "others";
  label: string;
  active?: boolean;
  onClick: () => void;
};

export const CategoryButton = ({ category, label, active, onClick }: CategoryButtonProps) => {
  return (
    <Button
      variant={active ? "default" : "outline"}
      className="flex flex-col items-center gap-1 h-auto py-2"
      onClick={onClick}
    >
      <CategoryIcon category={category} />
      <span className="text-sm">{label}</span>
    </Button>
  );
};