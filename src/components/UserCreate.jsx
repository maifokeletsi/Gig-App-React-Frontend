import { useNavigate } from "react-router-dom";
import UserForm from "./UserForm";
import { createUser } from "../api/userApi";
import { parseJwt } from "../utils/parseJwt";

const UserCreate = () => {
  const navigate = useNavigate();

  const handleCreate = async (user) => {
    // try {
    //   const response = await createUser(user);

    //   console.log(" response", response)
    //   console.log(" response.data", response.data)
    //   console.log("response.data.token", response.data.token)

    //   // Store the created user in localStorage
    //   localStorage.setItem("token", response.data.token);

    //   navigate("/dashboard");
    //   window.location.reload(); // refresh the app
    // } catch (error) {
    //   console.error("Error creating user:", error);
    // }

     try {
          const res = await createUser(user);
    
          if (res.data.success) {
            localStorage.setItem("token", res.data.token);
    
            const token = localStorage.getItem("token");
            const user = token ? parseJwt(token) : null;
    
            navigate("/dashboard"); // redirect to dashboard
            alert(user.message);
          } else {
            //console.log("Msg: " + res.data.message.replace(/^\d+\s+\w+\s+/, "").replace(/"/g, ""));
            alert(res.data.message.replace(/^\d+\s+\w+\s+/, "").replace(/"/g, ""));
          }
        } catch {
          alert("Network error. Please try again.");
        }
  };

  return (
    <div className="p-6">
      <UserForm onSubmit={handleCreate} />
    </div>
  );
};

export default UserCreate;
