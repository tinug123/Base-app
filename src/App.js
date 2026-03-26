import "./App.css";
import React, { useContext, useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SampleSidebar from "./SampleSidebar";
import WithoutNav from "./Components/Common/WithoutNav";
import WithNav from "./Components/Common/WithNav";
import RoutingList from "./AppModel";
import { AuthContext, localData } from "./Components/Common/AuthContext";
import Error401 from "./Components/Layout/Error401";
import Error500 from "./Components/Layout/Error500";
import Login from "./Components/Module/Login/Login";

function App() {
  const AppRoutes = RoutingList();
  // const { cookies } = useContext(AuthContext);
  const [priviledge, setPriviledge] = useState(
    localData.get("UserPrivileges") || []
  );

  // useEffect(() => {
  //   setPriviledge(localData.get("UserPrivileges") || []);
  // }, [cookies]);

  return (
    <Router>
      <Routes>
        <Route element={<WithoutNav />}>
          <Route path="/" element={<Login />} />
          <Route path="/Error401" element={<Error401 />} />
          <Route path="/Error500" element={<Error500 />} />
        </Route>

        {/* Routes with navigation */}
        <Route element={<WithNav />}>
          {AppRoutes.map((route) => {
            // Perform privilege check dynamically
            const hasAccess = route.requiredPrivileges
              ? route.requiredPrivileges.some((priv) =>
                  priviledge.includes(priv)
                )
              : true; // Default to true if no privileges are required

            return (
              <Route
                key={route.path}
                path={route.path}
                element={hasAccess ? route.element : <Error401 />}
              />
            );
          })}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
