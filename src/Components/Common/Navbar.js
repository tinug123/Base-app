import React from "react";
import Header from "../Layout/Header";
import Sidebar from "../Layout/Sidebar";
import { LayoutProvider } from "./LayoutContext";
// import Header from "./Header";

function Navbar() {
  return (
    <LayoutProvider>
      <div>
        <div className="main-loader" style={{ display: "none" }}>
          <div className="large-indicator">
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
        <Header />
        <Sidebar />
      </div>
    </LayoutProvider>
  );
}

export default Navbar;
