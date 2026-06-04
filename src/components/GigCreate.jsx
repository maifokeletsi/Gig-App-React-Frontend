// src/components/GigCreate.jsx
import { createGig } from "../api/advertisedGigApi";
import GigForm from "./GigForm";

const GigCreate = () => {
  const handleCreate = async ({ data, files }) => {
    try {
      const response = await createGig({ data, files });
      console.log("Gig created:", response.data);
      alert("Gig created successfully!");
    } catch (err) {
      console.error("Error creating gig:", err);
      alert("Error creating gig. Please try again.");
    }
  };

  return (
        <div>
          <GigForm onSubmit={handleCreate} />
        </div>
  );
};

export default GigCreate;
