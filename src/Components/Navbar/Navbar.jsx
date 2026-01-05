import React, { useState, useEffect, useRef } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import { Search, Bell, User, ChevronDown } from 'lucide-react'
import { logout } from '../../Firebase'
import { useNavigate } from 'react-router-dom'
const Navbar = () => {

  const navref = useRef(null);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (navref.current) {
        if (window.scrollY > 80) {
          navref.current.classList.add("nav_dark");
        } else {
          navref.current.classList.remove("nav_dark");
        }
      }
    });
  }, []);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleBellClick = () => {
    console.log('Notifications clicked');
  };

  const handleAccountClick = () => {
    console.log('Account clicked');
    setIsDropdownOpen(false);
  };

  const handleHelpCenterClick = () => {
    console.log('Help Center clicked');
    setIsDropdownOpen(false);
  };

  const handleSignOutClick = () => {
    setIsDropdownOpen(false);
    logout();
    navigate('/login');
  };

  return (
    <div className='navbar' ref={navref}>
      <div className="navbar-left">
        <img
          src="/aura-brand.svg"
          alt="AURA"
          className="brand-logo brand-animation"
          onClick={() => navigate('/')}
          style={{ height: '45px', cursor: 'pointer' }}
        />
      </div>

      <div className="navbar-center">
        <ul>
          <li onClick={() => { navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Home</li>
          <li onClick={() => {
            if (window.location.pathname !== '/') {
              navigate('/');
              setTimeout(() => document.getElementById('tv-section')?.scrollIntoView({ behavior: 'smooth' }), 500);
            } else {
              document.getElementById('tv-section')?.scrollIntoView({ behavior: 'smooth' });
            }
          }}>TV Shows</li>
          <li onClick={() => {
            if (window.location.pathname !== '/') {
              navigate('/');
              setTimeout(() => document.getElementById('movies-section')?.scrollIntoView({ behavior: 'smooth' }), 500);
            } else {
              document.getElementById('movies-section')?.scrollIntoView({ behavior: 'smooth' });
            }
          }}>Movies</li>
          <li onClick={() => {
            if (window.location.pathname !== '/') {
              navigate('/');
              setTimeout(() => document.getElementById('new-section')?.scrollIntoView({ behavior: 'smooth' }), 500);
            } else {
              document.getElementById('new-section')?.scrollIntoView({ behavior: 'smooth' });
            }
          }}>New & Popular</li>
          <li onClick={() => navigate('/mylist')}>My List</li>
        </ul>
      </div>

      <div className="navbar-right">
        <div className="search-container">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            placeholder="Search..."
            className="search-input"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && e.target.value.trim()) {
                navigate(`/search?q=${e.target.value}`);
              }
            }}
          />
        </div>

        <button
          className="icon-button"
          onClick={handleBellClick}
          title="Notifications"
        >
          <Bell className="icon" size={20} />
        </button>

        <div className="user-dropdown" ref={dropdownRef}>
          <button
            className="user-button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            title="User Menu"
          >
            <User className="profile" size={24} />
            <ChevronDown className="caret" size={16} />
          </button>

          {isDropdownOpen && (
            <div className="dropdown-menu">
              <div className="dropdown-item" onClick={handleAccountClick}>
                Account
              </div>
              <div className="dropdown-item" onClick={handleHelpCenterClick}>
                Help Center
              </div>
              <div className="dropdown-separator"></div>
              <div className="dropdown-item" onClick={handleSignOutClick}>
                Sign out
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )



}

export default Navbar;
