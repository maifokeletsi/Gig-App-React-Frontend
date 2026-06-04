import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteUser, getAllUsers } from "../api/userApi";
import UserCard from "./UserCard";

const UserList = () => {
  const [users, setusers] = useState([]);

  const fetchusers = async () => {
    const res = await getAllUsers();
    setusers(res.data);
  };

  const handleDelete = async (id) => {
    await deleteUser(id);
    fetchusers();
  };

  useEffect(() => {
    fetchusers();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Users</h1>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {users.map((user) => (
          <UserCard key={user.id} user={user} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
};

export default UserList;
