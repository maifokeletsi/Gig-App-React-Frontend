import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { deleteUser, getUserById } from "../api/userApi";
import UserCard from "./UserCard";

const UserListByUserId = () => {
  const { id } = useParams();
  const [users, setusers] = useState([]);
  

  const fetchusers = async () => {
    const res = await getUserById(id);
    setusers(res.data);
  };

  const handleApplicantStatus = async (id) => {
    await deleteUser(id);
    fetchusers();
  };

  useEffect(() => {
    fetchusers();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">User</h1>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {users.map((user) => (
          <UserCard key={user.id} user={user} onApplicantStatus={handleApplicantStatus} />
        ))}
      </div>
    </div>
  );
};

export default UserListByUserId;
