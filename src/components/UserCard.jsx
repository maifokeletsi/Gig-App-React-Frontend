import { Link } from "react-router-dom";
import { Mail, Phone, User as UserIcon, Trash2, Edit, Eye } from "lucide-react";

const UserCard = ({ user, onDelete }) => {
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden border hover:shadow-xl transition-shadow duration-300">
      {/* Card Header */}
      <div className="bg-green-600 px-4 py-3">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <UserIcon size={18} /> {user.email}
        </h2>
      </div>

      {/* Card Body */}
      <div className="p-4 space-y-2 text-gray-700">
        <p className="flex items-center gap-2">
          <Phone size={16} className="text-green-500" />
          <span>{user.cellPhoneNum || "N/A"}</span>
        </p>
        <p className="flex items-center gap-2">
          <Mail size={16} className="text-green-500" />
          <span>
            {user.socialMediaName} ({user.socialMediaUsername})
          </span>
        </p>
      </div>

      {/* Card Footer - Actions */}
      <div className="flex justify-between items-center bg-gray-50 px-4 py-3">
        <div className="flex gap-2">
          <Link
            to={`/users/${user.id}`}
            className="flex items-center gap-1 bg-green-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-600 transition"
          >
            <Eye size={14} /> View
          </Link>
          <Link
            to={`/users/edit/${user.id}`}
            className="flex items-center gap-1 bg-yellow-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-yellow-600 transition"
          >
            <Edit size={14} /> Edit
          </Link>
        </div>
        <button
          onClick={() => onDelete(user.id)}
          className="flex items-center gap-1 bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition"
        >
          <Trash2 size={14} /> Delete
        </button>
      </div>
    </div>
  );
};

export default UserCard;
