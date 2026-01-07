import React from "react";

const AcceptTask = ({data}) => {
 
  return (
    <div className="relative bg-gradient-to-br from-blue-600 to-blue-500 text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition duration-300">

      {/* Date */}
      <span className="absolute top-4 right-4 text-xs text-white/80">
        {data.date}
      </span>

      {/* Content */}
      <div>
        {/* Priority */}
        <span className="inline-block mb-3 text-xs font-semibold bg-black/30 px-3 py-1 rounded-full">
          {data.category}
        </span>

        <h3 className="text-xl font-semibold leading-tight">
          {data.title}
        </h3>

        <p className="text-sm text-white/90 mt-1">
          {data.description}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6">
        <button
          className="flex-1 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold py-2.5 rounded-lg transition active:scale-95"
        >
          Completed
        </button>

        <button
          className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold py-2.5 rounded-lg transition active:scale-95"
        >
          Failed
        </button>
      </div>

    </div>
  );
};

export default AcceptTask;
