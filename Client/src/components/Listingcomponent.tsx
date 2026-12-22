import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';
import type { Listing } from '../types/listing';
import { demoListings } from '../data/demoListings';

const Listingcomponent = () => {
    const { id } = useParams<{ id: string }>();
    const [data, setData] = useState<Listing | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await api.get(`/listings/${id}`);
                setData(response.data);
            } catch (err) {
                const demo = demoListings.find((l) => l._id === id);
                if (demo) setData(demo);
                else setError(err instanceof Error ? err.message : 'Failed to fetch listing');
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchData();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    if (!data) return <div>Listing not found</div>;

    return (
        <div className="mx-auto max-w-5xl px-4"><Link to="/" className="text-sm underline">← All stays</Link>
        <div className="mt-4 grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border border-gray-200 shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <img src={data.image} alt={data.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800">{data.title}</h3>
                    <p className="mt-1 text-sm text-gray-500">{data.location}, {data.country}</p>
                <p className="mt-2 text-gray-600 text-sm">{data.description}</p>
                <p className="mt-3 font-semibold">₹{data.price.toLocaleString("en-IN")} / night</p>
                    <button className="mt-4 w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition-colors">
                        Reserve (demo)
                    </button>
                </div>
            </div>
        </div></div>
    );
};

export default Listingcomponent;
