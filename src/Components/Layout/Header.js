import React, { useState } from "react";
import { LayoutContextValues } from "../Common/LayoutContext";
import { ToastContainer } from "react-toastify";

export default function Header() {
  const { searchQuery, handleSearchChange, filteredLinks } =
    LayoutContextValues();

  const onbtnFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  return (
    <>
      {/* <!-- Header --> */}
      <div className="header">
        <div className="main-header">
          <div className="header-left" style={{ width: "12%" }}>
            <a href="#" className="logo">
              <img
                src="assets/img/logo.svg"
                alt="Logo"
                style={{ maxWidth: "90%" }}
              />
            </a>
            <a href="#" className="dark-logo">
              <img src="assets/img/logo-white.svg" alt="Logo" />
            </a>
          </div>
          <a id="mobile_btn" className="mobile_btn" href="#sidebar">
            <span className="bar-icon">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </a>

          <div className="header-user">
            <div className="nav user-menu nav-list">
              <div
                className="me-auto d-flex align-items-center"
                id="header-search"
              >
                <a id="toggle_btn" href="#" className="btn btn-menubar me-1">
                  <i className="ti ti-arrow-bar-to-left"></i>
                </a>
                {/* <!-- Search --> */}

                <div className="input-group input-group-flat d-inline-flex me-1">
                  <span className="input-icon-addon">
                    <i className="ti ti-search"></i>
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="form-control"
                    placeholder="Search in HRMS"
                  />
                  <span className="input-group-text">
                    <kbd>CTRL + / </kbd>
                  </span>
                </div>
                {/* <!-- /Search --> */}
              </div>

              <div className="d-flex align-items-center">
                <div className="me-1">
                  <a
                    href="#"
                    className="btn btn-menubar btnFullscreen"
                    onClick={() => onbtnFullscreen()}
                  >
                    <i className="ti ti-maximize"></i>
                  </a>
                </div>

                <div className="me-1 notification_item">
                  <a
                    href="#"
                    className="btn btn-menubar position-relative me-1"
                    id="notification_popup"
                    data-bs-toggle="dropdown"
                  >
                    <i className="ti ti-bell"></i>
                    <span className="notification-status-dot"></span>
                  </a>
                  <div className="dropdown-menu dropdown-menu-end notification-dropdown p-4">
                    <div className="d-flex align-items-center justify-content-between border-bottom p-0 pb-3 mb-3">
                      <h4 className="notification-title">Notifications (2)</h4>
                      <div className="d-flex align-items-center">
                        <a href="#" className="text-primary fs-15 me-3 lh-1">
                          Mark all as read
                        </a>
                        <div className="dropdown">
                          <a
                            href="#"
                            className="bg-white dropdown-toggle"
                            data-bs-toggle="dropdown"
                          >
                            <i className="ti ti-calendar-due me-1"></i>Today
                          </a>
                          <ul className="dropdown-menu mt-2 p-3">
                            <li>
                              <a href="#" className="dropdown-item rounded-1">
                                This Week
                              </a>
                            </li>
                            <li>
                              <a href="#" className="dropdown-item rounded-1">
                                Last Week
                              </a>
                            </li>
                            <li>
                              <a href="#" className="dropdown-item rounded-1">
                                Last Month
                              </a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="noti-content">
                      <div className="d-flex flex-column">
                        <div className="border-bottom mb-3 pb-3">
                          <a href="activity.html">
                            <div className="d-flex">
                              <span className="avatar avatar-lg me-2 flex-shrink-0">
                                <img
                                  src="assets/img/profiles/avatar-27.jpg"
                                  alt="Profile"
                                />
                              </span>
                              <div className="flex-grow-1">
                                <p className="mb-1">
                                  <span className="text-dark fw-semibold">
                                    Shawn
                                  </span>
                                  performance in Math is below the threshold.
                                </p>
                                <span>Just Now</span>
                              </div>
                            </div>
                          </a>
                        </div>
                        <div className="border-bottom mb-3 pb-3">
                          <a href="activity.html" className="pb-0">
                            <div className="d-flex">
                              <span className="avatar avatar-lg me-2 flex-shrink-0">
                                <img
                                  src="assets/img/profiles/avatar-23.jpg"
                                  alt="Profile"
                                />
                              </span>
                              <div className="flex-grow-1">
                                <p className="mb-1">
                                  <span className="text-dark fw-semibold">
                                    Sylvia
                                  </span>{" "}
                                  added appointment on 02:00 PM
                                </p>
                                <span>10 mins ago</span>
                                <div className="d-flex justify-content-start align-items-center mt-1">
                                  <span className="btn btn-light btn-sm me-2">
                                    Deny
                                  </span>
                                  <span className="btn btn-primary btn-sm">
                                    Approve
                                  </span>
                                </div>
                              </div>
                            </div>
                          </a>
                        </div>
                        <div className="border-bottom mb-3 pb-3">
                          <a href="activity.html">
                            <div className="d-flex">
                              <span className="avatar avatar-lg me-2 flex-shrink-0">
                                <img
                                  src="assets/img/profiles/avatar-25.jpg"
                                  alt="Profile"
                                />
                              </span>
                              <div className="flex-grow-1">
                                <p className="mb-1">
                                  New student record{" "}
                                  <span className="text-dark fw-semibold">
                                    {" "}
                                    George
                                  </span>
                                  is created by{" "}
                                  <span className="text-dark fw-semibold">
                                    Teressa
                                  </span>
                                </p>
                                <span>2 hrs ago</span>
                              </div>
                            </div>
                          </a>
                        </div>
                        <div className="border-0 mb-3 pb-0">
                          <a href="activity.html">
                            <div className="d-flex">
                              <span className="avatar avatar-lg me-2 flex-shrink-0">
                                <img
                                  src="assets/img/profiles/avatar-01.jpg"
                                  alt="Profile"
                                />
                              </span>
                              <div className="flex-grow-1">
                                <p className="mb-1">
                                  A new teacher record for{" "}
                                  <span className="text-dark fw-semibold">
                                    Elisa
                                  </span>{" "}
                                </p>
                                <span>09:45 AM</span>
                              </div>
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex p-0">
                      <a href="#" className="btn btn-light w-100 me-2">
                        Cancel
                      </a>
                      <a href="activity.html" className="btn btn-primary w-100">
                        View All
                      </a>
                    </div>
                  </div>
                </div>
                <div className="dropdown profile-dropdown">
                  <a
                    href="#"
                    className="dropdown-toggle d-flex align-items-center"
                    data-bs-toggle="dropdown"
                  >
                    <span className="avatar avatar-sm online">
                      <img
                        src="assets/img/profiles/avatar-12.jpg"
                        alt="Img"
                        className="img-fluid rounded-circle"
                      />
                    </span>
                  </a>
                  <div className="dropdown-menu shadow-none">
                    <div className="card mb-0">
                      <div className="card-header">
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-lg me-2 avatar-rounded">
                            <img
                              src="assets/img/profiles/avatar-12.jpg"
                              alt="img"
                            />
                          </span>
                          <div>
                            <h5 className="mb-0">Kevin Larry</h5>
                            <p className="fs-12 fw-medium mb-0">
                              warren@example.com
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="card-footer py-1">
                        <a
                          className="dropdown-item d-inline-flex align-items-center p-0 py-2"
                          href="login.html"
                        >
                          <i className="ti ti-login me-2"></i>Logout
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* <!-- Mobile Menu --> */}
          <div className="dropdown mobile-user-menu">
            <a
              href="#"
              className="nav-link dropdown-toggle"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i className="fa fa-ellipsis-v"></i>
            </a>
            <div className="dropdown-menu dropdown-menu-end">
              <a className="dropdown-item" href="login.html">
                Logout
              </a>
            </div>
          </div>
          {/* <!-- /Mobile Menu --> */}
        </div>
      </div>
      {/* <!-- /Header --> */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
}
