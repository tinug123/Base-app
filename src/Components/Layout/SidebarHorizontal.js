import React from 'react'
import { Link } from 'react-router-dom'

export default function SidebarHorizontal({ filteredLinks = [] }) {
  return (
 <>
     <div className="sidebar sidebar-horizontal" id="horizontal-menu">
        <div className="sidebar-menu">
          <div className="main-menu">
            <ul className="nav-menu">
              {filteredLinks.map((section, sectionIndex) => (
                <React.Fragment key={sectionIndex}>
                  {/* Render section title if user has the required privilege */}
                  {/* {section?.titlePrivilege
                  ?.split(",")
                  .some((priv) => priviledge?.includes(priv)) && ( */}
                  <li className="menu-title">
                    <span>{section.title}</span>
                  </li>
                  {/* )} */}

                  {/* Loop over links in the section */}
                  {section.links.map((link, linkIndex) => (
                    <React.Fragment key={linkIndex}>
                      {/* Conditionally render link based on user privilege */}
                      {/* {link.Privilege.split(",").some((priv) =>
                        priviledge?.includes(priv)
                      ) && ( */}
                      <li
                        className={`submenu`}
                        id={link.path}
                        key={linkIndex}
                        // onClick={liActionClick}
                        title={link.label}
                      >
                        <Link to={link.path}>
                          <i className={link.icon}></i>
                          <span>{link.label}</span>
                          {link.subLinks && (
                            <span className="menu-arrow"></span>
                          )}
                        </Link>

                        {/* Render sublinks if available */}
                        {link.subLinks && (
                          <ul>
                            {link.subLinks.map((subLink, subLinkIndex) => (
                              <li key={subLinkIndex}>
                                <Link to={subLink.path}>{subLink.label}</Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                      {/* )} */}
                    </React.Fragment>
                  ))}
                </React.Fragment>
              ))}
            </ul>

            {/* User profile and theme toggle */}
            <div className="d-xl-flex align-items-center d-none">
              <a href="#" className="me-3 avatar avatar-sm">
                <img
                  src="assets/img/profiles/avatar-07.jpg"
                  alt="profile"
                  className="rounded-circle"
                />
              </a>
              <a
                href="#"
                className="btn btn-icon btn-sm rounded-circle mode-toggle"
              >
                <i className="ti ti-sun"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

 </>
  )
}
