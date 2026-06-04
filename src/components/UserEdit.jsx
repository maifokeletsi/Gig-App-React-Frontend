import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUserById, updateUser } from "../api/userApi";
import UserUpdateForm from "./UserUpdateForm";

const UserEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setuser] = useState(null);

  useEffect(() => {
    getUserById(id).then((res) => setuser(res.data));
  }, [id]);

  const handleUpdate = async (updateduser) => {
    await updateUser(id, updateduser);
    navigate("/dashboard");
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Edit Service user</h1>
      <UserUpdateForm initialData={user} onSubmit={handleUpdate} />
    </div>
  );
};

export default UserEdit;