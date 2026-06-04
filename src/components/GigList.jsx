// src/components/GigList.jsx
import { useEffect, useState } from "react";
import { getAllGigs } from "../api/advertisedGigApi";
import { createApplication } from "../api/applicationApi";
import GigCardAllGigs from "./GigCardAllGigs";

const GigList = () => {
  const [gigs, setGigs] = useState([]);


  const fetchGigs = async () => {
    try {
      const res = await getAllGigs();
      setGigs(res.data);
    } catch (error) {
      console.error("Error fetching gigs:", error.getMessage());
    }
  };

  const handleApply = async (applicationData) => {
    try {
      const res = await createApplication(applicationData);
      fetchGigs();
      
      alert(res.message);

     
    } catch (error) {
      alert(error.response?.data?.message);;
    }
     
  };

  useEffect(() => {
    fetchGigs();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Advertised Gigs</h1>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {gigs.map((gig) => (
          <GigCardAllGigs key={gig.id} gig={gig} onApply={handleApply} />
        ))}
      </div>
    </div>
  );
};

export default GigList;
