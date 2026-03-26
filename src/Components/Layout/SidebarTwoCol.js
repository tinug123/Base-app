import React from "react";
import { Link } from "react-router-dom";

export default function SidebarTwoCol({ filteredLinks = [], userRoles = [] }) {
  return (
    <>
      <div className="two-col-sidebar" id="two-col-sidebar">
        <div className="sidebar sidebar-twocol">
          <div className="twocol-mini">
            <a href="index.html" className="logo-small">
              <img
                src="assets/img/logo-small.svg"
                alt="Logo"
                style={{ maxWidth: "90%" }}
              />
            </a>
            <div className="sidebar-left slimscroll">
              <div
                className="nav flex-column align-items-center nav-pills"
                id="sidebar-tabs"
                role="tablist"
                aria-orientation="vertical"
              >
                {filteredLinks.map((section, sectionIndex) => (
                  <a
                    href="#"
                    key={sectionIndex}
                    className={`nav-link ${sectionIndex == 0 ? "active" : ""}`}
                    title={section.title}
                    data-bs-toggle="tab"
                    data-bs-target={`#${section.id}`}
                  >
                    <i className={section.icon}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="sidebar-right">
            <div className="sidebar-logo mb-4">
              <a href="#" className="logo logo-normal">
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
            <div className="sidebar-scroll">
              {/* <h6 className="mb-3">Welcome to SmartHR</h6> */}
              <div className="text-center rounded bg-light p-3 mb-4">
                <div className="avatar avatar-lg online mb-3">
                  <img
                    src="assets/img/profiles/avatar-02.jpg"
                    alt="Img"
                    className="img-fluid rounded-circle"
                  />
                </div>
                <h6 className="fs-12 fw-normal mb-1">Adrian Herman</h6>
                <p className="fs-10">System Admin</p>
              </div>
              <div className="tab-content" id="v-pills-tabContent">
                {filteredLinks.map((section, sectionIndex) => (
                  <div
                    className={`tab-pane fade ${
                      sectionIndex == 0 ? "active show" : ""
                    }`}
                    id={section.id}
                    key={sectionIndex}
                  >
                    <ul>
                      {/* Loop over links in the section */}
                      {section.links.map((link, linkIndex) => (
                        <li
                          className={`removeActive ${
                            sectionIndex == 0 && linkIndex == 0 ? "active" : ""
                          }`}
                          id={link.path}
                          key={linkIndex}
                          title={link.label}
                        >
                          <Link to={link.path}>
                            <i className={link.icon}></i>
                            <span>{link.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
