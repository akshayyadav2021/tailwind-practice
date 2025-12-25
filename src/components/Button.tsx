const Button = () => {
  return (
    <div className="space-x-4">
      <button className="bg-green-500 text-white px-4 py-2 rounded">
        Success
      </button>

      <button className="bg-red-500 text-white px-4 py-2 rounded">
        Danger
      </button>

      <button className="border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-500 hover:text-white">
        Outline
      </button>
    </div>
  );
};

export default Button;