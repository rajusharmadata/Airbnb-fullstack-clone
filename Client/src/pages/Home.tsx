import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";
import type { Listing } from "../types/listing";

const Home = () => {
  const navigate = useNavigate();
  const [listings, setListings] = React.useState<Listing[]>([]);

  React.useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await api.get("/listings");
        setListings(response.data);
      } catch (error: any) {
        console.error(error?.response?.data || error.message);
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
          <h2 className="text-3xl font-semibold mb-6">
            Featured Listings
          </h2>

          {listings.length === 0 ? (
            <p>No listings available.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {listings.map((listing) => (
                <div
                  key={listing._id}
                  onClick={() => handleListingClick(listing._id)}
                  className="border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition cursor-pointer"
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
                    <p className="text-gray-600 mb-4">
                      {listing.description}
                    </p>
                    <p className="text-red-500 font-bold">
                      ${listing.price} / night
                    </p>
                  </div>
                </div>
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
