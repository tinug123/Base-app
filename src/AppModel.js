import React from "react";
import { useCookies } from "react-cookie";
import SampleSidebar from "./SampleSidebar";
import Error401 from "./Components/Layout/Error401";
import SampleIndex from "./Components/Module/Sample";
import Login from "./Components/Module/Login/Login";

const RoutingList = () => {
  const routes = [
    {
      path: "/SampleSidebar",
      isValidatedUser: ["CONFCREATE"],
      element: <SampleSidebar />,
    },
    {
      path: "/SampleIndex",
      isValidatedUser: ["CONFCREATE"],
      element: <SampleIndex />,
    },
   
   
   
  ];

  return routes;
};

export default RoutingList;
