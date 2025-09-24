import React from "react";
import Pill from "./Pill";

const Card: React.FC = () => {
  return (
    <div className="border rounded-lg shadow-md p-4 w-[300px] bg-white">
      <h2 className="text-lg font-semibold mb-2">Beautiful Apartment</h2>
      <p className="text-gray-600 mb-3">
        This is a sample description of a nice place to stay.
      </p>

      <div className="p-2 flex gap-2 mt-2">
        <Pill title="Top Villa" />
        <Pill title="Self CheckIn" />
        <Pill title="Free Reschedule" />
      </div>
    </div>
  );
};

export default Card;
