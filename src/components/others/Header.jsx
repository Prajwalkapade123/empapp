import React from "react";

const Header = ({ changeUser, user }) => {

  const logOutUser = () => {
    localStorage.removeItem("loggedInUser");
    changeUser(null);
  };

  return (
    <header className="w-full bg-gradient-to-r from-[#1c1c1c] to-[#2a2a2a] shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <h1 className="text-2xl sm:text-3xl font-semibold text-gray-100 leading-tight">
          Hello <br className="sm:hidden" />
          <span className="text-4xl font-semibold">
            {user?.role === "admin"
              ? "Admin 👋"
              : `${user?.firstName} 👋`}
          </span>
        </h1>

        <button
          onClick={logOutUser}
          className="self-start sm:self-auto bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-medium transition duration-200"
        >
          Log Out
        </button>

      </div>
    </header>
  );
};

export default Header;
