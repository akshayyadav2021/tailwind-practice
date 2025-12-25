const Card = () => {
  return (
    <div className="max-w-sm bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
      <h2 className="text-xl font-bold text-gray-800 mb-2">
        Tailwind Card
      </h2>
      <p className="text-gray-600 mb-4">
        This is a simple card built using Tailwind CSS.
      </p>
      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Learn More
      </button>
    </div>
  );
};

export default Card;