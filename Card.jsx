function Card({ title, description, children }) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 w-full max-w-sm">
      
      <h2 className="text-xl font-bold text-gray-800 mb-3">
        {title}
      </h2>

      <p className="text-gray-600 text-sm mb-4">
        {description}
      </p>

      <div className="mt-4">
        {children}
      </div>

    </div>
  );
}

export default Card;
