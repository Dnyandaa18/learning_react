import axios from "axios";
import { useState } from "react";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getData = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        "https://picsum.photos/v2/list?page=2&limit=100",
      );
      setUserData(response.data);
    } catch (requestError) {
      setError("Could not load images. Please try again.");
      console.error(requestError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black p-4 text-white">
      <button
        onClick={getData}
        disabled={loading}
        className="bg-pink-400 p-3 m-4 
    active:scale-95 rounded disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Loading..." : "Get Data"}
      </button>

      {error && <p className="mx-4 text-red-400">{error}</p>}

      {userData.length === 0 && !loading && !error && (
        <p className="mx-4">No user available</p>
      )}

      <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {userData.map((user) => (
          <div
            key={user.id}
            className="overflow-hidden rounded-lg bg-neutral-900"
          >
            <img
              src={user.download_url}
              alt={`Photo by ${user.author}`}
              className="h-64 w-full object-cover"
              loading="lazy"
            />
            <p className="p-3 text-sm">Photo by {user.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
