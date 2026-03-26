import React from "react";
import { Link } from "react-router-dom";

export default function SidebarInner({
  filteredLinks = [],
  liActionClick = {},
}) {
  return (
    <>
      <div className="sidebar-inner slimscroll" style={{ overflow: "scroll" }}>
        <div id="sidebar-menu" className="sidebar-menu">
          <ul>
            {filteredLinks.map((section, sectionIndex) => (
              <React.Fragment key={sectionIndex}>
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
                    {/* {link.Privilege.split(",").some((priv) =>
                        priviledge?.includes(priv)
                      ) && ( */}
                    <li
                      className={`removeActive`}
                      id={link.path}
                      key={linkIndex}
                      onClick={liActionClick}
                      title={link.label}
                    >
                      <Link to={link.path}>
                        <i className={link.icon}></i>
                        <span>{link.label}</span>
                      </Link>
                    </li>
                    {/* )} */}
                  </React.Fragment>
                ))}
              </React.Fragment>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
