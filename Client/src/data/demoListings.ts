// Same sample listings the API serves without MongoDB; used client-side only
// if the API itself is unreachable, so the page is never blank in a demo.
import type { Listing } from "../types/listing";
export const demoListings: Listing[] = [
  {
    _id: "demo-goa-beach-house",
    title: "Beach house near Baga",
    description: "Two-bedroom house a short walk from the beach, with a shaded sit-out and a small kitchen for slow mornings.",
    price: 4200,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
    location: "Baga, Goa",
    country: "India",
  },
  {
    _id: "demo-manali-cabin",
    title: "Pine cabin above Manali",
    description: "Wooden cabin with a fireplace and valley-facing balcony. Good base for walks towards Old Manali.",
    price: 3100,
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80",
    location: "Manali, Himachal Pradesh",
    country: "India",
  },
  {
    _id: "demo-jaipur-haveli",
    title: "Courtyard room in a Jaipur haveli",
    description: "Room opening onto a shared courtyard in the old city, close to the bazaars and Hawa Mahal.",
    price: 2400,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    location: "Jaipur, Rajasthan",
    country: "India",
  },
  {
    _id: "demo-bengaluru-flat",
    title: "Work-friendly flat in Indiranagar",
    description: "One-bedroom flat with a desk, fast Wi-Fi and cafes on the same street. Suits a longer work stay.",
    price: 2800,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    location: "Bengaluru, Karnataka",
    country: "India",
  },
  {
    _id: "demo-udaipur-lake-view",
    title: "Lake-view room in Udaipur",
    description: "Top-floor room looking over Lake Pichola, with breakfast on the terrace.",
    price: 3600,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80",
    location: "Udaipur, Rajasthan",
    country: "India",
  },
  {
    _id: "demo-rishikesh-river-stay",
    title: "River-side stay in Rishikesh",
    description: "Simple rooms near the Ganga ghats, yoga deck on the roof and home-cooked meals on request.",
    price: 1800,
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=900&q=80",
    location: "Rishikesh, Uttarakhand",
    country: "India",
  },
];
