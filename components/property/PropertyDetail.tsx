import React from "react";
import { PropertyProps } from "@/interfaces/index";
import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";

interface PropertyDetailProps {
  property: PropertyProps;
}

const PropertyDetail: React.FC<PropertyDetailProps> = ({ property }) => {
  return (
    <div className="container mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <h1 className="text-4xl font-bold">{property.name}</h1>
        <div className="flex items-center space-x-4 mt-2">
          <span className="text-yellow-500">{property.rating} ★</span>
          <span>
            {property.address.city}, {property.address.country}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <img
            src={property.image}
            alt={property.name}
            className="col-span-2 w-full h-96 object-cover rounded-lg"
          />
          {property.images?.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${property.name}-${idx}`}
              className="w-full h-48 object-cover rounded-lg"
            />
          ))}
        </div>

        <div className="mt-6">
          <h2 className="text-2xl font-semibold mb-2">Description</h2>
          <p>{property.description}</p>
        </div>

        <div className="mt-6">
          <h2 className="text-2xl font-semibold mb-2">
            What this place offers
          </h2>
          <ul className="flex flex-wrap gap-2">
            {property.category.map((amenity, idx) => (
              <li key={idx} className="bg-gray-200 p-2 rounded-md text-sm">
                {amenity}
              </li>
            ))}
          </ul>
        </div>

        <ReviewSection reviews={property.reviews} />
      </div>

      <div>
        <BookingSection price={property.price} />
      </div>
    </div>
  );
};

export default PropertyDetail;
