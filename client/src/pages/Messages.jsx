import { useEffect, useState } from "react";
import API from "../utils/api";

const Messages = () => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const { data } = await API.get("/messages");
        setMessages(data);
      } catch (err) {
        setMessages([{ id: 1, sender: { name: "System" }, content: "Start a conversation by offering help on a request!" }]);
      }
    };
    fetchMessages();
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-10 px-6">
       <h1 className="text-3xl font-bold mb-8">Messages</h1>
       <div className="bg-brand-card rounded-3xl border border-gray-100 overflow-hidden">
         {messages.map(m => (
           <div key={m.id} className="p-6 border-b border-gray-100 hover:bg-gray-50 transition-colors">
              <p className="text-sm font-bold text-brand-teal mb-1">{m.sender.name}</p>
              <p className="text-gray-700">{m.content}</p>
           </div>
         ))}
       </div>
    </div>
  );
};
export default Messages;