import React, { useState, useEffect } from "react";
import { navbarStyles } from "../assets/dummyStyles";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Award, LogIn, LogOut, Menu, X } from "lucide-react";

const Navbar = ({ logoSrc }) => {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // ✅ Check login status when component mounts
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    setLoggedIn(!!token);
  }, []);

  // ✅ Logout function
  const handleLogout = () => {
    try {
      localStorage.removeItem("authToken"); // remove only token
    } catch {
      // safely ignore localStorage errors
    }

    // Dispatch event for global auth updates
    window.dispatchEvent(
      new CustomEvent("authChanged", { detail: { user: null } })
    );

    setMenuOpen(false);
    setLoggedIn(false);

    // Redirect to login page
    try {
      navigate("/login");
    } catch {
      window.location.href = "/login";
    }
  };

  return (
    <nav className={navbarStyles.nav}>
      <div
        className={navbarStyles.decorativePattern}
        style={{ backgroundImage: navbarStyles.decorativePatternBackground }}
      ></div>
      <div className={navbarStyles.bubble1}></div>
      <div className={navbarStyles.bubble2}></div>
      <div className={navbarStyles.bubble3}></div>

      <div className={navbarStyles.container}>
        {/* LOGO */}
        <div className={navbarStyles.logoContainer}>
          <Link to="/" className={navbarStyles.logoButton}>
            <div className={navbarStyles.logoInner}>
              <img
                src={
                  logoSrc ||
                  "https://yt3.googleusercontent.com/eD5QJD-9uS--ekQcA-kDTCu1ZO4d7d7BTKLIVH-EySZtDVw3JZcc-bHHDOMvxys92F7rD8Kgfg=s900-c-k-c0x00ffffff-no-rj"
                }
                alt="QuizMaster logo"
                className={navbarStyles.logoImage}
              />
            </div>
          </Link>
        </div>

        {/* TITLE */}
        <div className={navbarStyles.titleContainer}>
          <div className={navbarStyles.titleBackground}>
            <h1 className={navbarStyles.titleText}>Hexagon Quiz Application</h1>
          </div>
        </div>

        {/* DESKTOP BUTTONS (only visible on md and above) */}
        <div className={navbarStyles.desktopButtonsContainer}>
          <div className={navbarStyles.spacer}>
            <NavLink to="/results" className={navbarStyles.resultsButton}>
              <Award className={navbarStyles.buttonIcon} />
              My Result
            </NavLink>

            {loggedIn ? (
              <button
                onClick={handleLogout}
                className={navbarStyles.logoutButton}
              >
                <LogOut className={navbarStyles.buttonIcon} />
                Log Out
              </button>
            ) : (
              <NavLink to="/login" className={navbarStyles.loginButton}>
                <LogIn className={navbarStyles.buttonIcon} />
                Log In
              </NavLink>
            )}
          </div>
        </div>

        {/* MOBILE MENU (only visible below md) */}
        <div className={navbarStyles.mobileMenuContainer}>
          <button
            onClick={() => setMenuOpen((s) => !s)}
            className={navbarStyles.menuToggleButton}
          >
            {menuOpen ? (
              <X className={navbarStyles.menuIcon} />
            ) : (
              <Menu className={navbarStyles.menuIcon} />
            )}
          </button>

          {menuOpen && (
            <div className={navbarStyles.mobileMenuPanel}>
              <ul className={navbarStyles.mobileMenuList}>
                <li>
                  <NavLink
                    to="/results"
                    className={navbarStyles.mobileMenuItem}
                    onClick={() => setMenuOpen(false)}
                  >
                    <Award className={navbarStyles.mobileMenuIcon} />
                    My Result
                  </NavLink>
                </li>

                {loggedIn ? (
                  <li>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className={navbarStyles.mobileMenuItem}
                    >
                      <LogOut className={navbarStyles.mobileMenuIcon} />
                      Log Out
                    </button>
                  </li>
                ) : (
                  <li>
                    <NavLink
                      to="/login"
                      className={navbarStyles.mobileMenuItem}
                      onClick={() => setMenuOpen(false)}
                    >
                      <LogIn className={navbarStyles.mobileMenuIcon} />
                      Log In
                    </NavLink>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
