import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../utils/api";

const RequestDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setUserRole(payload.role);
      } catch (e) { console.error(e); }
    }

    const fetchRequest = async () => {
      try {
        setLoading(true);
        const { data } = await API.get(`/requests/${id}`);
        setRequest(data);
      } catch (err) {
        console.error(err);
        setRequest(null);
      } finally { setLoading(false); }
    };
    fetchRequest();
  }, [id]);

  const handleOfferHelp = async () => {
    if (!message.trim()) return alert("Please type a message!");
    try {
      await API.post("/messages", {
        receiver: request.creator._id, 
        content: `HELP OFFER: ${message} (Ref: ${request.title})`
      });
      alert("Offer sent to requester!");
      navigate("/dashboard"); // Redirect to dashboard as requested
    } catch (err) {
      alert("Failed to send offer. Ensure messages route is connected.");
    }
  };

  if (loading) return <div className="p-20 text-center font-bold">Loading...</div>;
  if (!request) return <div className="p-20 text-center text-red-500">Request not found.</div>;

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
      <div className="bg-brand-dark rounded-[2.5rem] p-12 mb-8 text-white shadow-lg">
        <h1 className="text-4xl font-black mb-4">{request.title}</h1>
        <p className="text-gray-400 text-lg">{request.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {(userRole === "Can Help" || userRole === "Both") && (
            <div className="bg-brand-card rounded-[2rem] p-8 border border-brand-teal/20">
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tighter">I can help</h3>
              <textarea 
                className="w-full bg-white border border-gray-200 rounded-2xl p-5 mb-4 outline-none focus:border-brand-teal"
                placeholder="Explain how you can assist..."
                rows="4"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button onClick={handleOfferHelp} className="bg-brand-teal text-white px-10 py-3 rounded-full font-black">
                Send Help Offer
              </button>
            </div>
          )}
        </div>
        <div className="bg-brand-card rounded-[2rem] p-8 border border-gray-100 h-fit">
          <h3 className="text-xs font-bold text-gray-400 uppercase mb-4">Requester</h3>
          <p className="font-bold text-brand-text">{request.creator?.name || "Community Member"}</p>
        </div>
      </div>
    </div>
  );
};

export default RequestDetail;