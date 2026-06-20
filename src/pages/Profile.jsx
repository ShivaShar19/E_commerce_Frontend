import { useEffect, useState } from "react";
import api from "../api/axios";
import { toast } from "react-toastify";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get("/users/me");
      setUser(response.data);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load profile");
    }
  };

  if (!user) {
    return (
      <div className="text-center mt-10">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <div className="card">

        <h1 className="text-3xl font-bold mb-8">
          My Profile
        </h1>

        <div className="space-y-6">

          <div>
            <p className="text-gray-500">
              Name
            </p>
            <p className="text-xl font-medium">
              {user.name}
            </p>
          </div>

          <div>
            <p className="text-gray-500">
              Email
            </p>
            <p className="text-xl font-medium">
              {user.email}
            </p>
          </div>

          <div>
            <p className="text-gray-500">
              Role
            </p>
            <p className="text-xl font-medium">
              {user.role}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;