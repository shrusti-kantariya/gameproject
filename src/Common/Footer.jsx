import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      className="footer-wrapper footer-layout2"
      data-bg-src="assets/img/bg/footer2-bg.png"
    >
      <div className="container">
        <div className="text-center">
          <div
            className="footer-top-shape bg-repeat"
            data-bg-src="assets/img/bg/jiji-bg.png"
          />
        </div>
      </div>
      <div className="widget-area">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-md-6 col-xl-auto">
              <div className="widget footer-widget">
                <div className="th-widget-about">
                  <div className="about-logo">
                    <a href="index.html">
                      <span
                        data-mask-src="assets/img/logo.svg"
                        className="logo-mask"
                      />{" "}
                      <img src="assets/img/logo.svg" alt="Bame" />
                    </a>
                  </div>
                  <p className="about-text">
                    Beyond esports tournaments, include a broader calendar of
                    gaming events, conferences, and conventions.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-xl-auto">
              <div className="widget widget_nav_menu footer-widget">
                <h3 className="widget_title">Useful Link</h3>
                <div className="menu-all-pages-container">
                  <ul className="menu">
                    <li>
                      <Link to="/">
                        <i className="far fa-angle-right" />
                        Home
                      </Link>
                    </li>
                    <li>
                      <Link to="/about">
                        <i className="far fa-angle-right" />
                        About
                      </Link>
                    </li>
                    <li>
                      <Link to="/games">
                        <i className="far fa-angle-right" />
                        Games
                      </Link>
                    </li>
                    <li>
                      <Link to="/contact">
                        <i className="far fa-angle-right" />
                        Contact
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="copyright-wrap text-center bg-repeat"
        data-bg-src="assets/img/bg/jiji-bg.png"
      >
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-lg-6">
              <p
                className="copyright-text bg-repeat"
                data-bg-src="assets/img/bg/jiji-bg.png"
              >
                <i className="fal fa-copyright" /> Copyright 2025{" "}
                <Link to="/">GameSphere</Link> All Rights Reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
