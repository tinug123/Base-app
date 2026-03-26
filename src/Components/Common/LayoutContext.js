import React, { createContext, useState, useContext } from "react";

// Create context with default values
export const LayoutContext = createContext({
  searchQuery: "",
  filteredLinks: [],
  setSearchQuery: () => {},
  handleSearchChange: () => {},
});

function LayoutProvider({ children, sidebarLinks = [] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredLinks, setFilteredLinks] = useState(sidebarLinks);

  // Function to handle search input changes
  const handleSearchChange = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    // Filter sidebar links based on the search query
    const filtered = sidebarLinks
      .map((section) => {
        const filteredSection = {
          ...section,
          links: section.links.filter((link) =>
            link.label.toLowerCase().includes(query)
          ),
        };
        return filteredSection.links.length > 0 ? filteredSection : null;
      })
      .filter(Boolean); // Remove any sections that have no links

    setFilteredLinks(filtered); // Update filtered links
  };

  // Context value that will be provided to the children components
  const contextValue = {
    searchQuery,
    setSearchQuery,
    handleSearchChange,
    filteredLinks,
  };

  return (
    <LayoutContext.Provider value={contextValue}>
      {children}
    </LayoutContext.Provider>
  );
}

// Custom hook to access the context values
const LayoutContextValues = () => useContext(LayoutContext);

export { LayoutProvider, LayoutContextValues };
