import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { useAuth } from "@/contexts/AuthContext";
import { database } from "@/lib/firebase";
import { ref, push, onValue, off } from "firebase/database";
import { toast } from "sonner";
import { MessageSquare, MapPin } from "lucide-react";

type Message = {
  id: string;
  userId: string;
  userName: string;
  text: string;
  timestamp: number;
  distance: number;
};

export const ChatBox = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();
  const [userLocation, setUserLocation] = useState<{lat: number; lng: number} | null>(null);
  const [locationStatus, setLocationStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    if (navigator.geolocation) {
      setLocationStatus('loading');
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setLocationStatus('success');
          console.log("User location set:", position.coords);
          toast.success("Location detected successfully");
        },
        (error) => {
          console.error("Error getting location:", error);
          setLocationStatus('error');
          toast.error("Could not get your location. Chat features may be limited.");
        }
      );
    } else {
      setLocationStatus('error');
      toast.error("Geolocation is not supported by your browser");
    }

    const messagesRef = ref(database, 'messages');
    onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const messageList = Object.entries(data).map(([id, msg]: [string, any]) => ({
          id,
          ...msg,
        }));
        
        const filteredMessages = userLocation 
          ? messageList.filter(msg => calculateDistance(
              userLocation.lat,
              userLocation.lng,
              msg.location.lat,
              msg.location.lng
            ) <= 2
          )
          : messageList;

        setMessages(filteredMessages);
        console.log("Messages updated:", filteredMessages);
      }
    });

    return () => {
      off(ref(database, 'messages'));
    };
  }, [userLocation]);

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const sendMessage = async () => {
    if (!user || !userLocation) {
      toast.error("Cannot send message. Please ensure you're logged in and location is enabled.");
      return;
    }

    if (!newMessage.trim()) return;

    try {
      const messagesRef = ref(database, 'messages');
      await push(messagesRef, {
        userId: user.uid,
        userName: user.email?.split('@')[0] || 'Anonymous',
        text: newMessage,
        timestamp: Date.now(),
        location: userLocation
      });
      
      setNewMessage("");
      console.log("Message sent successfully");
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message");
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!isOpen && (
        <div className="flex flex-col items-end gap-2">
          <div className={`text-sm px-3 py-1 rounded-full ${
            locationStatus === 'loading' ? 'bg-yellow-100 text-yellow-800' :
            locationStatus === 'success' ? 'bg-green-100 text-green-800' :
            'bg-red-100 text-red-800'
          }`}>
            <MapPin className="inline-block mr-1 h-4 w-4" />
            {locationStatus === 'loading' ? 'Detecting location...' :
             locationStatus === 'success' ? 'Location active' :
             'Location error'}
          </div>
          <Button
            onClick={() => setIsOpen(true)}
            className="rounded-full w-12 h-12 flex items-center justify-center bg-primary hover:bg-primary/90 shadow-lg"
          >
            <MessageSquare className="h-6 w-6" />
          </Button>
        </div>
      )}

      {isOpen && (
        <div className="w-80 bg-white rounded-lg shadow-lg border border-gray-200 animate-in slide-in-from-bottom-2">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-semibold">Nearby Chat (2km radius)</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="h-8 w-8 p-0"
            >
              ×
            </Button>
          </div>
          
          <ScrollArea className="h-[300px] p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`mb-2 p-2 rounded-lg ${
                  message.userId === user?.uid
                    ? "bg-primary text-white ml-auto"
                    : "bg-gray-100"
                } max-w-[80%] ${message.userId === user?.uid ? "ml-auto" : "mr-auto"}`}
              >
                <div className="text-xs opacity-75">{message.userName}</div>
                <div>{message.text}</div>
              </div>
            ))}
          </ScrollArea>

          <div className="p-4 border-t border-gray-200 flex gap-2">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            />
            <Button onClick={sendMessage}>Send</Button>
          </div>
        </div>
      )}
    </div>
  );
};