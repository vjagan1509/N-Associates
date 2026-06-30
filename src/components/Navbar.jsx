import React, { useState, useEffect } from 'react';
import './App.css'; // Separate file for custom CSS transitions

const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null);

  // Track window resizing to apply responsive menu states mirroring the jQuery logic
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 767);
    };
    
    handleResize(); // Initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMobileDropdownClick = (index, e) => {
    if (!isMobile) return;
    
    // Prevent standard navigation if clicking the top-level item to expand the menu
    e.preventDefault();
    
    if (openMobileDropdown === index) {
      setOpenMobileDropdown(null);
    } else {
      setOpenMobileDropdown(index);
    }
  };

  return (
    <nav className="navbar navbar-default navbar-fixed-top">
      <div className="container-fluid">
        {/* Brand/Header for Mobile Toggle */}
        <div className="navbar-header">
          <button 
            type="button" 
            className="navbar-toggle" 
            id="mob" 
            onClick={toggleMobileMenu}
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
          </button>
          
          <a className="navbar-brand" href="https://www.vaishlaw.com/">
            <img 
              src="https://www.vaishlaw.com/wp-content/uploads/2019/05/logo.png" 
              alt="Vaish Law Logo" 
              className="img-responsive"
            />
          </a>
        </div>

        {/* Main Navigation Links */}
        <div className={`navbar-collapse collapse ${isMobileMenuOpen ? 'menu-mobwe in' : ''}`}>
          {isMobileMenuOpen && (
            <div className="close-menu-wrapper">
              <span id="cross" onClick={toggleMobileMenu}>&times;</span>
            </div>
          )}
          
          <ul className="nav navbar-nav navbar-right">
            <li><a href="https://www.vaishlaw.com/about-vaish-law/">About Us</a></li>
            
            {/* Practice Areas Dropdown */}
            <li className={`menu-item-has-children dropdown ${openMobileDropdown === 0 ? 'open' : ''}`}>
              <a 
                href="https://www.vaishlaw.com/practice-areas/" 
                onClick={(e) => handleMobileDropdownClick(0, e)}
              >
                {isMobile && (
                  <i className={`fa ${openMobileDropdown === 0 ? 'fa-minus' : 'fa-plus'}`}></i>
                )}
                Practice Areas
              </a>
              <ul className={`sub-menu dropdown-menu ${openMobileDropdown === 0 ? 'open' : ''}`}>
                <li><a href="https://www.vaishlaw.com/practice-areas/corporate-commercial/">Corporate & Commercial</a></li>
                <li><a href="https://www.vaishlaw.com/practice-areas/direct-tax/">Direct Tax</a></li>
                <li><a href="https://www.vaishlaw.com/practice-areas/indirect-tax/">Indirect Tax</a></li>
                <li><a href="https://www.vaishlaw.com/practice-areas/intellectual-property-rights/">IPR</a></li>
              </ul>
            </li>

            <li><a href="https://www.vaishlaw.com/ourteam/">Our Team</a></li>
            <li><a href="https://www.vaishlaw.com/publications/">Publications</a></li>
            <li><a href="https://www.vaishlaw.com/internship/">Internship</a></li>
            <li><a href="https://www.vaishlaw.com/contact-us/">Contact Us</a></li>
            
            {/* Search Trigger Icon */}
            <li className="search-trigger-li">
              <span id="sercha" onClick={toggleSearch}>
                <i className="fa fa-search"></i>
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Slide down Search Container */}
      {isSearchOpen && (
        <div className="serchbox-div">
          <div className="container">
            <form role="search" method="get" id="searchform" action="https://www.vaishlaw.com/">
              <div className="input-group">
                <input 
                  type="text" 
                  placeholder="Search site..." 
                  name="s" 
                  id="s" 
                  autoFocus 
                  className="form-control"
                />
                <span className="input-group-btn">
                  <button type="submit" className="btn btn-default">Go</button>
                  <span id="serchab" onClick={toggleSearch} className="close-search">&times;</span>
                </span>
              </div>
            </form>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;