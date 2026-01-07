import { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmpDashboard from "./components/Dashboard/EmpDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { AuthContext } from "./context/AuthProvider";

const App = () => {
const { employees } = useContext(AuthContext);

  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);

  const authData = useContext(AuthContext);

  // ✅ SAFE localStorage check
  useEffect(() => {
  const storedUser = localStorage.getItem("loggedInUser");

  if (storedUser && employees?.length) {
    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser.role);

    if (parsedUser.role === "employee") {
      const employee = employees.find(
        (e) => e.email === parsedUser.email
      );
      setLoggedInUserData(employee);
    }
  }
}, [employees]);


  const handleLogin = (email, password) => {
  if (email === "admin@company.com" && password === "123") {
    setUser("admin");
    localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
    return;
  }

  const employee = employees.find(
    (e) => e.email === email && e.password === password
  );

  if (employee) {
    setUser("employee");
    setLoggedInUserData(employee);
    localStorage.setItem(
      "loggedInUser",
      JSON.stringify({ role: "employee", email })
    );
  } else {
    alert("Invalid Credentials");
  }
};


  return (
    <>
      {!user && <Login handleLogin={handleLogin} />}

      {user === "admin" && <AdminDashboard  changeUser={setUser}/>}
      {user === "employee" && (
        <EmpDashboard changeUser={setUser} data={loggedInUserData} />
      )}
    </>
  );
};

export default App;
