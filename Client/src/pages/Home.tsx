import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";
import type { Listing } from "../types/listing";
import { demoListings } from "../data/demoListings";

const Home = () => {
  const navigate = useNavigate();
  const [listings, setListings] = React.useState<Listing[]>([]);
  const [usingDemo, setUsingDemo] = React.useState(false);

  React.useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await api.get("/listings");
        if (Array.isArray(response.data) && response.data.length) {
          setListings(response.data);
        } else {
          setListings(demoListings);
          setUsingDemo(true);
        }
      } catch (error: any) {
        console.error(error?.response?.data || error.message);
        setListings(demoListings);
        setUsingDemo(true);
      }
    };
    fetchListings();
  }, []);

  const handleListingClick = (id: string) => {
    navigate(`/listing/${id}`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        <section className="max-w-7xl mx-auto px-4 py-8">
          <h2 className="text-2xl font-semibold mb-2">Stays</h2>
          {usingDemo && (
            <p className="text-sm text-gray-600 mb-6">
              Showing sample listings — the API is not reachable right now. Start the server in <code>Server/</code> to load live data.
            </p>
          )}

          {listings.length === 0 ? (
            <p>No listings available.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {listings.map((listing) => (
                <button type="button"
                  key={listing._id}
                  onClick={() => handleListingClick(listing._id)}
                  className="text-left border rounded-lg overflow-hidden hover:border-gray-400 transition cursor-pointer bg-white"
                >
                  <img
                    src={listing.image}
                    alt={listing.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold mb-2">
                      {listing.title}
                    </h3>
                    <p className="text-sm text-gray-500">{listing.location}</p>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {listing.description}
                    </p>
                    <p className="text-red-500 font-bold">
                      ₹{listing.price.toLocaleString("en-IN")} / night
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
