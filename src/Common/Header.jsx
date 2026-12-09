import React from "react";
import { Link } from "react-router-dom";

function Header() {
  const handleClick = () => {
    const menuToggle = document.querySelector(".th-menu-toggle");
    const menuWrapper = document.querySelector(".th-menu-wrapper");
    menuToggle.classList.toggle("th-body-visible");
    menuWrapper.classList.toggle("th-body-visible");
  };
  return (
    <>
      {/* <div className="cursor-animation cursor-image" /> */}
      <div className="th-menu-wrapper">
        <div className="th-menu-area text-center">
          <button className="th-menu-toggle" onClick={handleClick}>
            <i className="fal fa-times" />
          </button>
          <div className="mobile-logo">
            <Link to="/">
              <span data-mask-src="assets/img/logo.svg" className="logo-mask" />
              <img src="assets/img/logo.svg" alt="Bame" />
            </Link>
          </div>
          <div className="th-mobile-menu">
            <ul>
              <li>
                <Link to="/">HOME</Link>
              </li>

              <li>
                <Link to="/about">About</Link>
              </li>

              <li>
                <Link to="/games">GAMES</Link>
              </li>


              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <header className="th-header header-layout1">
        <div className="sticky-wrapper">
          <div className="menu-area">
            <div className="container">
              <div className="row align-items-center justify-content-between">
                <div className="col-auto">
                  <div className="header-logo">
                    <a href="index.html">
                      <span
                        data-mask-src="assets/img/logo.svg"
                        className="logo-mask"
                      />{" "}
                      <img src="assets/img/logo.svg" alt="Bame" />
                    </a>
                  </div>
                </div>
                <div className="col-auto">
                  <nav className="main-menu d-none d-lg-inline-block">
                    <ul>
                      <li>
                        <Link to="/">HOME</Link>
                      </li>
                      <li>
                        <Link to="/about">About</Link>
                      </li>
                      <li>
                        <Link to="/games">Games</Link>
                      </li>
                      <li>
                        <Link to="/contact">Contact</Link>
                      </li>
                    </ul>
                  </nav>
                  <div className="header-button d-flex d-lg-none">
                    <button
                      type="button"
                      className="th-menu-toggle"
                      onClick={() => handleClick()}
                    >
                      <span className="btn-border" />
                      <i className="far fa-bars" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="logo-bg" />
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
