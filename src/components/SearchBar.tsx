import { Search } from "lucide-react";
import { Input } from "./ui/input";

export const SearchBar = () => {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
      <Input
        className="pl-10 w-full"
        placeholder="Search for food, groceries, medicines..."
      />
    </div>
  );
};