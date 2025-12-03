import React, { useState } from "react";

interface BookingSectionProps {
  price: number;
}

const BookingSection: React.FC<BookingSectionProps> = ({ price }) => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 1;
    const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime();
    return diff > 0 ? diff / (1000 * 3600 * 24) : 1;
  };

  const total = price * calculateNights();

  return (
    <div className="bg-white p-6 shadow-md rounded-lg sticky top-6">
      <h3 className="text-xl font-semibold mb-4">${price}/night</h3>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Check-in</label>
        <input
          type="date"
          className="border p-2 w-full rounded-md"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Check-out</label>
        <input
          type="date"
          className="border p-2 w-full rounded-md"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </div>

      <div className="mb-4">
        <p className="font-medium">
          Total payment: <span className="font-bold">${total}</span>
        </p>
      </div>

      <button className="w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 transition">
        Reserve Now
      </button>
    </div>
  );
};

export default BookingSection;
