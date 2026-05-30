import { useEffect, useState } from "react";
import logo from "../../assets/image/logo.png";
import { Link } from "react-router-dom";
import { Search, Bell, User, ChevronDown } from "lucide-react";
import styles from "./Header.module.css";

function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileopen, setIsProfileopen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll effect
  useEffect(() => {
console.log("useEffect working");
  const handleScroll = () => {

    console.log("scrolling", window.scrollY);

    if(window.scrollY > 50){
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };

}, []);

  return (
    <header
  className={`${styles.header} ${
    isScrolled ? styles.scrolled : ""
  }`}
>
      {/* Left Section */}
      <div className={styles.leftSection}>
        <img
          src={logo}
          alt="logo"
          className={styles.logo}
        />

        {/* Navigation */}
        <nav className={styles.nav}>
          <Link className={styles.navLink} to="/">
            Home
          </Link>

          <Link className={styles.navLink} to="/tv-shows">
            TV Shows
          </Link>

          <Link className={styles.navLink} to="/movies">
            Movies
          </Link>

          <Link className={styles.navLink} to="/new-popular">
            New & Popular
          </Link>

          <Link className={styles.navLink} to="/my-list">
            My List
          </Link>

          <Link className={styles.navLink} to="/language">
            Browse by Language
          </Link>
        </nav>
      </div>

      {/* Right Section */}
      <div className={styles.rightSection}>
        
        {/* Search */}
        <div className={styles.searchContainer}>
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className={styles.searchButton}
          >
            <Search size={20} />
          </button>

          {isSearchOpen && (
            <input
              type="text"
              placeholder="Movie title"
              className={styles.searchInput}
            />
          )}
        </div>

        {/* Notifications */}
        <button className={styles.iconButton}>
          <Bell size={20} />

          <span className={styles.notificationBadge}>
            4
          </span>
        </button>

        {/* Profile */}
        <div className={styles.profilecontainer}>
          <button
            className={styles.profileButton}
            onClick={() =>
              setIsProfileopen(!isProfileopen)
            }
          >
            <User size={20} />
            <ChevronDown size={18} />
          </button>

          {isProfileopen && (
            <div className={styles.profileMenu}>
              
              <Link
                className={styles.menuItem}
                to="/account"
              >
                Account
              </Link>

              <Link
                className={styles.menuItem}
                to="/help"
              >
                Help Center
              </Link>

              <hr
                className={styles.profileMenuDivider}
              />

              <button
                className={styles.signOutButton}
              >
                Sign out
              </button>

            </div>
          )}
        </div>

      </div>
    </header>
  );
}

export default Header;