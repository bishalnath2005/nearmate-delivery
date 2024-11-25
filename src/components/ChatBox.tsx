import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { useAuth } from "@/contexts/AuthContext";
import { database } from "@/lib/firebase";
import { ref, push, onValue, off } from "firebase/database";
import { toast } from "sonner";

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
  const { user } = useAuth();
  const [userLocation, setUserLocation] = useState<{lat: number; lng: number} | null>(null);

  useEffect(() => {
    // Get user's location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          console.log("User location set:", position.coords);
        },
        (error) => {
          console.error("Error getting location:", error);
          toast.error("Could not get your location. Chat features may be limited.");
        }
      );
    }

    // Subscribe to messages
    const messagesRef = ref(database, 'messages');
    onValue(messagesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const messageList = Object.entries(data).map(([id, msg]: [string, any]) => ({
          id,
          ...msg,
        }));
        
        // Filter messages within 2km radius if we have user location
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
    const R = 6371; // Earth's radius in km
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
    <div className="fixed bottom-4 right-4 w-80 bg-white rounded-lg shadow-lg border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold">Nearby Chat (2km radius)</h3>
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
  );
};