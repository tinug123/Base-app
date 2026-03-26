import React, { useContext } from "react";
// import { useCookies } from "react-cookie";
import { Outlet, Navigate } from "react-router";
import Navbar from "./Navbar";
// import { localData } from "../Context/AuthContext";

export default () => {
  //   const priviledge = localData.get("UserPrivileges");

  //   if (!priviledge) {
  //     return <Navigate to="/" replace={true} />;
  //   }
  return (
    <>
      <Navbar />
      <div className="main-wrapper">
        {/* <!-- Page Wrapper --> * */}
        <div className="page-wrapper">
          <div className="content">
            <Outlet />
          </div>
          <div className="footer d-sm-flex align-items-center justify-content-between border-top bg-white p-2">
            <p className="mb-0">vaanam technologies.</p>
            <p>
              Designed &amp; Developed By{" "}
              <a href="https://vaanamtech.com/" className="text-primary">
                vaanam technologies
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
