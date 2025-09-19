import React from "react";

const Card = ({ title, content }) => {
  return (
    <div className="p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p>{content}</p>
    </div>
  );
};

export default Card;
