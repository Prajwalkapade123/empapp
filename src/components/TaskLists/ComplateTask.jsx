import React from "react";

const ComplateTask = ({data}) => {
  return (
    <div className="relative bg-gradient-to-br from-yellow-500 to-yellow-400 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition duration-300">

      {/* Date */}
      <span className="absolute top-4 right-4 text-xs text-white/80">
        {data.date}
      </span>

      {/* Priority */}
      <span className="inline-block mb-3 text-xs font-semibold bg-black/30 px-3 py-1 rounded-full">
        {data.category}
      </span>

      {/* Title */}
      <h3 className="text-xl font-semibold leading-tight">
        {data.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-white/90 mt-1">
        {data.description}
      </p>

      {/* Status Button */}
      <button
        disabled
        className="mt-6 w-full bg-green-600 text-white text-sm font-semibold py-2.5 rounded-lg cursor-not-allowed opacity-90"
      >
        ✅ Completed
      </button>

    </div>
  );
};

export default ComplateTask;
