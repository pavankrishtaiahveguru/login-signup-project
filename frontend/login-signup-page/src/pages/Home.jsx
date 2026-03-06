import { useEffect, useState } from "react";
import axios from "axios";

const Home = () => {

  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {

    const storedUser = localStorage.getItem("userDetails");
    const token = localStorage.getItem("token");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    const fetchProfile = async () => {

      try {

        const res = await axios.get(
          "http://localhost:8080/api/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setMessage(res.data);

      } catch (err) {
        console.log(err);
      }

    };

    if (token) {
      fetchProfile();
    }

  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white shadow-lg rounded-xl p-10 text-center w-105">

        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Welcome to BuyNest
        </h1>

        {!user && (
          <p className="text-gray-600 text-lg">
            Please login or signup using the navigation bar.
          </p>
        )}

        {user && (
          <>
            <p className="text-lg text-gray-700 mt-4">
              Hello{" "}
              <span className="font-semibold text-blue-600">
                {user.name}
              </span>{" "}
              👋
            </p>

            <p className="text-gray-500 mt-2">
              {message}
            </p>
          </>
        )}

      </div>

    </div>
  );
};

export default Home;