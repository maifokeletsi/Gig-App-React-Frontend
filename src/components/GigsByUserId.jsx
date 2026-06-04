import { useEffect, useState } from "react";
import { deleteGig, getGigsByUserId } from "../api/advertisedGigApi";
import { parseJwt } from "../utils/parseJwt";
import GigCard from "./GigCard";

const GigsByUserId = () => {
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");
  const user = token ? parseJwt(token) : null;

  useEffect(() => {
    if (!user?.id) return;

    getGigsByUserId(user.id)
      .then((res) => {
        setGigs(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching gigs:", err);
        setLoading(false);
      });
  }, [user?.id]);

  const handleDelete = async (id) => {
    await deleteGig(id);
    const res = await getGigsByUserId(user.id);
    setGigs(res.data);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <p className="text-gray-600 text-lg font-medium">Loading gigs...</p>
        </div>
      </div>
    );
  }

  if (gigs.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-800">No Gigs Found</h2>
          <p className="text-gray-500 mt-2">
            You haven't advertised any gigs yet. Start by creating one!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        {/* Page Header Card */}
        <div className="bg-green-100 shadow-md rounded-xl p-6 mb-8 text-center">
          <h1 className="text-3xl font-bold text-green-700">Your Advertised Gigs</h1>
          <p className="text-gray-600 mt-2">
            Manage, edit, or delete your posted gigs with ease.
          </p>
        </div>

        {/* Gigs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gigs.map((gig) => (
            <GigCard key={gig.id} gig={gig} onDelete={handleDelete} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GigsByUserId;
