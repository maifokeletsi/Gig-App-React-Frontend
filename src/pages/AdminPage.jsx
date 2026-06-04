import React from "react";

function AdminPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-blue-700">Admin Dashboard</h1>
      <p className="mt-4 text-gray-600">
        Welcome Admin! You have full access to manage users and system settings.
      </p>
    </div>
  );
}

export default AdminPage;
