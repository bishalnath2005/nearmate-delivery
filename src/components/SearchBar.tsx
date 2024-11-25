import { Search, MapPin } from "lucide-react";
import { Input } from "./ui/input";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const SearchBar = () => {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationStatus, setLocationStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [address, setAddress] = useState<string>("");

  useEffect(() => {
    if (navigator.geolocation) {
      setLocationStatus('loading');
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const coords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setLocation(coords);
          setLocationStatus('success');
          console.log("Location detected:", coords);
          
          // Reverse geocoding to get address
          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.lat}&lon=${coords.lng}`
            );
            const data = await response.json();
            const shortAddress = data.address.road || data.address.suburb || data.address.city || "Location found";
            setAddress(shortAddress);
            console.log("Address found:", shortAddress);
          } catch (error) {
            console.error("Error getting address:", error);
            setAddress("Location found");
          }
        },
        (error) => {
          console.error("Error getting location:", error);
          setLocationStatus('error');
          toast.error("Could not get your location");
        }
      );
    } else {
      setLocationStatus('error');
      toast.error("Geolocation is not supported by your browser");
    }
  }, []);

  return (
    <div className="space-y-2">
      <div className={`flex items-center gap-2 text-sm px-3 py-1 rounded-full ${
        locationStatus === 'loading' ? 'bg-yellow-100 text-yellow-800' :
        locationStatus === 'success' ? 'bg-green-100 text-green-800' :
        'bg-red-100 text-red-800'
      }`}>
        <MapPin className="h-4 w-4" />
        <span>
          {locationStatus === 'loading' ? 'Detecting location...' :
           locationStatus === 'success' ? address :
           'Location error'}
        </span>
      </div>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <Input
          className="pl-10 w-full"
          placeholder="Search for food, groceries, medicines..."
        />
      </div>
    </div>
  );
};