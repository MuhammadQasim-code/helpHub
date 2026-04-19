import { useEffect, useState } from "react";
import API from "../utils/api";

const Notifications = () => {
  const [notifs, setNotifs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifs = async () => {
      try {
        const { data } = await API.get("/notifications");
        setNotifs(data);
      } catch (err) {
        // Fallback for Demo
        setNotifs([{ id: 1, title: "Welcome to Helplytics!", type: "Reputation", time: "Just now", read: false }]);
      } finally {
        setLoading(false);
      }
    };
    fetchNotifs();
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-10 px-6">
       <h1 className="text-3xl font-bold mb-8">Notifications</h1>
       <div className="space-y-4">
         {notifs.map(n => (
           <div key={n.id} className={`p-6 rounded-2xl border ${n.read ? 'bg-gray-50' : 'bg-white border-brand-teal/20 shadow-sm'} flex justify-between items-center`}>
             <div>
               <p className="font-bold text-gray-900">{n.title}</p>
               <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">{n.type} • {n.time || "Recent"}</p>
             </div>
             {!n.read && <div className="w-2 h-2 bg-brand-teal rounded-full"></div>}
           </div>
         ))}
       </div>
    </div>
  );
};
export default Notifications;