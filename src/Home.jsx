import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      &lt;&gt;
      <div className="th-hero-wrapper hero-3" id="hero">
        <div
          className="th-hero-bg"
          style={{ backgroundImage: "url(assets/img/hero/hero-bg3-1.png)" }}

        />
        <div className="container">
          <div className="hero-style3">
            <span
              className="sub-title custom-anim-left wow"
              data-wow-duration="1.2s"
              data-wow-delay="0.1s"
            >
              Play, Improve &amp; Win
            </span>
            <h1
              className="hero-title custom-anim-left wow"
              data-wow-duration="1.2s"
              data-wow-delay="0.2s"
            >
              Online Fantasy
            </h1>
            <h1
              className="hero-title style2 text-theme custom-anim-left wow"
              data-wow-duration="1.2s"
              data-wow-delay="0.3s"
            >
              Video Game
            </h1>
            <div
              className="btn-group custom-anim-left wow"
              data-wow-duration="1.2s"
              data-wow-delay="0.5s"
            >
              <Link to={"/games"} className="th-btn">
                EXPLORE MORE <i className="fa-solid fa-arrow-right ms-2" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="overflow-hidden space" id="about-sec">
        <div className="about-bg-img shape-mockup" data-top={0} data-left={0}>
          <img src="assets/img/bg/about-bg1.png" alt="img" />
        </div>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xl-6 mb-50 mb-xl-0">
              <div className="img-box4">
                <div
                  className="custom-anim-left wow"
                  data-wow-duration="1.5s"
                  data-wow-delay="0.2s"
                >
                  <img
                    className
                    src="assets/img/normal/about4-1.png"
                    alt="About"
                  />
                </div>
                <div className="img2">
                  <img src="assets/img/normal/about4-2.png" alt="About" />
                </div>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="about-wrap4">
                <div
                  className="title-area mb-35 custom-anim-left wow"
                  data-wow-duration="1.5s"
                  data-wow-delay="0.1s"
                >
                  <span className="sub-title style3">
                    <span className="sub-title-shape icon-masking">
                      <span
                        className="mask-icon"
                        data-mask-src="assets/img/bg/section-title-bg.svg"
                      />{" "}
                    </span>
                    About Our Gaming Site
                  </span>
                  <h2 className="sec-title mb-0">
                    Beyond Gaming It's an Odyssey.
                  </h2>
                  <p className="mt-20">
                    Emerging trends in the esports industry include the growth
                    of mobile esports, the integration of virtual reality in
                    gaming experiences, and the increasing involvement of
                    traditional sports.
                  </p>
                </div>
                <div className="row gy-60">
                  <div className="col-sm-6">
                    <div className="counter-card">
                      <div className="media-body">
                        <h2 className="box-number">
                          <span className="counter-number">1.6</span>K
                          <span className="text-theme fw-medium">+</span>
                        </h2>
                        <p className="box-text">Our Daily Game Users</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="counter-card">
                      <div className="media-body">
                        <h2 className="box-number">
                          <span className="counter-number">50</span>M
                        </h2>
                        <p className="box-text">Game Downloads</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="counter-card">
                      <div className="media-body">
                        <h2 className="box-number">
                          <span className="counter-number">200</span>
                          <span className="text-theme fw-medium">+</span>
                        </h2>
                        <p className="box-text">Game Launched</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="counter-card">
                      <div className="media-body">
                        <h2 className="box-number">
                          <span className="counter-number">3.6</span>M
                        </h2>
                        <p className="box-text">Gaming Project Delivered</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="btn-wrap mt-50">
                  <a href="contact.html" className="th-btn">
                    EXPLORE MORE <i className="fa-solid fa-arrow-right ms-2" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="countdown-sec1 overflow-hidden"
        data-bg-src="assets/img/bg/countdown-sec1-bg.png"
        data-overlay="black"
        data-opacity={8}
      >
        <div
          className="countdown-thumb1-1 shape-mockup d-xl-block d-none"
          data-bottom={0}
          data-left="5%"
        >
          <img src="assets/img/normal/countdown1-1.png" alt="img" />
        </div>
        <div
          className="countdown-thumb1-2 shape-mockup d-xl-block d-none"
          data-bottom={0}
          data-right="3%"
        >
          <img src="assets/img/normal/countdown1-2.png" alt="img" />
        </div>
      </div>

      <div className="container-fluid p-0">
        <div className="gallery-area-3 space overflow-hidden position-relative">
          <div className="radient-border-top" />
          <div className="slider-area gallery-slider3">
            <div
              className="swiper th-slider"
              id="gallerySlider3"
              data-slider-options='{"breakpoints":{"0":{"slidesPerView":1},"576":{"slidesPerView":"1"},"768":{"slidesPerView":"1"},"992":{"slidesPerView":"2"},"1200":{"slidesPerView":"2"}},"centeredSlides":"true"}'
            >
              <div className="swiper-wrapper">
                <div className="swiper-slide gallery-card style2">
                  <div className="gallery-card-img">
                    <img src="assets/img/gallery/gallery_3_1.jpg" alt="img" />
                    <div className="img-overlay icon-masking">
                      <span
                        className="mask-icon"
                        data-mask-src="assets/img/gallery/gallery3_shape.jpg"
                      />{" "}
                      <img
                        src="assets/img/gallery/gallery3_shape.jpg"
                        alt="img"
                      />
                    </div>
                  </div>
                  <div className="gallery-content">
                    <div className="media-body">
                      <span className="gallery-card-subtitle">Video Game</span>
                      <h3 className="gallery-card-title">
                        <a href="game-details.html">Hunter of The Fire Man</a>
                      </h3>
                    </div>
                    <a
                      href="assets/img/gallery/gallery_3_1.jpg"
                      className="play-btn popup-image style6"
                    >
                      <i className="fa-solid fa-plus" />
                      <div className="icon-shape">
                        <svg
                          width={56}
                          height={56}
                          viewBox="0 0 56 56"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g filter="url(#filter0_i_935_1589)">
                            <path
                              d="M8.53554 1.46446C9.47322 0.526783 10.745 0 12.0711 0H43.9289C45.255 0 46.5268 0.526784 47.4645 1.46447L54.5355 8.53554C55.4732 9.47322 56 10.745 56 12.0711V14V28V42V43.9289C56 45.255 55.4732 46.5268 54.5355 47.4645L47.4645 54.5355C46.5268 55.4732 45.255 56 43.9289 56H12.0711C10.745 56 9.47322 55.4732 8.53553 54.5355L1.46446 47.4645C0.526783 46.5268 0 45.255 0 43.9289V42V28V14V12.0711C0 10.745 0.526784 9.47322 1.46447 8.53553L8.53554 1.46446Z"
                              fill="#0F1C23"
                            />
                          </g>
                          <defs>
                            <filter
                              id="filter0_i_935_1589"
                              x={0}
                              y={0}
                              width={56}
                              height={56}
                              filterUnits="userSpaceOnUse"
                              colorInterpolationFilters="sRGB"
                            >
                              <feFlood
                                floodOpacity={0}
                                result="BackgroundImageFix"
                              />
                              <feBlend
                                mode="normal"
                                in="SourceGraphic"
                                in2="BackgroundImageFix"
                                result="shape"
                              />
                              <feColorMatrix
                                in="SourceAlpha"
                                type="matrix"
                                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                                result="hardAlpha"
                              />
                              <feOffset />
                              <feGaussianBlur stdDeviation="3.5" />
                              <feComposite
                                in2="hardAlpha"
                                operator="arithmetic"
                                k2={-1}
                                k3={1}
                              />
                              <feColorMatrix
                                type="matrix"
                                values="0 0 0 0 0.258824 0 0 0 0 0.890196 0 0 0 0 0.47451 0 0 0 0.7 0"
                              />
                              <feBlend
                                mode="normal"
                                in2="shape"
                                result="effect1_innerShadow_935_1589"
                              />
                            </filter>
                          </defs>
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="swiper-slide gallery-card style2">
                  <div className="gallery-card-img">
                    <img src="assets/img/gallery/gallery_3_2.jpg" alt="img" />
                    <div className="img-overlay icon-masking">
                      <span
                        className="mask-icon"
                        data-mask-src="assets/img/gallery/gallery3_shape.jpg"
                      />{" "}
                      <img
                        src="assets/img/gallery/gallery3_shape.jpg"
                        alt="img"
                      />
                    </div>
                  </div>
                  <div className="gallery-content">
                    <div className="media-body">
                      <span className="gallery-card-subtitle">Video Game</span>
                      <h3 className="gallery-card-title">
                        <a href="game-details.html">Jedi Fallen Order</a>
                      </h3>
                    </div>
                    <a
                      href="assets/img/gallery/gallery_3_2.jpg"
                      className="play-btn popup-image style6"
                    >
                      <i className="fa-solid fa-plus" />
                      <div className="icon-shape">
                        <svg
                          width={56}
                          height={56}
                          viewBox="0 0 56 56"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g filter="url(#filter0_i_935_1589)">
                            <path
                              d="M8.53554 1.46446C9.47322 0.526783 10.745 0 12.0711 0H43.9289C45.255 0 46.5268 0.526784 47.4645 1.46447L54.5355 8.53554C55.4732 9.47322 56 10.745 56 12.0711V14V28V42V43.9289C56 45.255 55.4732 46.5268 54.5355 47.4645L47.4645 54.5355C46.5268 55.4732 45.255 56 43.9289 56H12.0711C10.745 56 9.47322 55.4732 8.53553 54.5355L1.46446 47.4645C0.526783 46.5268 0 45.255 0 43.9289V42V28V14V12.0711C0 10.745 0.526784 9.47322 1.46447 8.53553L8.53554 1.46446Z"
                              fill="#0F1C23"
                            />
                          </g>
                          <defs>
                            <filter
                              id="filter0_i_935_1589"
                              x={0}
                              y={0}
                              width={56}
                              height={56}
                              filterUnits="userSpaceOnUse"
                              colorInterpolationFilters="sRGB"
                            >
                              <feFlood
                                floodOpacity={0}
                                result="BackgroundImageFix"
                              />
                              <feBlend
                                mode="normal"
                                in="SourceGraphic"
                                in2="BackgroundImageFix"
                                result="shape"
                              />
                              <feColorMatrix
                                in="SourceAlpha"
                                type="matrix"
                                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                                result="hardAlpha"
                              />
                              <feOffset />
                              <feGaussianBlur stdDeviation="3.5" />
                              <feComposite
                                in2="hardAlpha"
                                operator="arithmetic"
                                k2={-1}
                                k3={1}
                              />
                              <feColorMatrix
                                type="matrix"
                                values="0 0 0 0 0.258824 0 0 0 0 0.890196 0 0 0 0 0.47451 0 0 0 0.7 0"
                              />
                              <feBlend
                                mode="normal"
                                in2="shape"
                                result="effect1_innerShadow_935_1589"
                              />
                            </filter>
                          </defs>
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="swiper-slide gallery-card style2">
                  <div className="gallery-card-img">
                    <img src="assets/img/gallery/gallery_3_3.jpg" alt="img" />
                    <div className="img-overlay icon-masking">
                      <span
                        className="mask-icon"
                        data-mask-src="assets/img/gallery/gallery3_shape.jpg"
                      />{" "}
                      <img
                        src="assets/img/gallery/gallery3_shape.jpg"
                        alt="img"
                      />
                    </div>
                  </div>
                  <div className="gallery-content">
                    <div className="media-body">
                      <span className="gallery-card-subtitle">Video Game</span>
                      <h3 className="gallery-card-title">
                        <a href="game-details.html">Genshin Impact Game</a>
                      </h3>
                    </div>
                    <a
                      href="assets/img/gallery/gallery_3_3.jpg"
                      className="play-btn popup-image style6"
                    >
                      <i className="fa-solid fa-plus" />
                      <div className="icon-shape">
                        <svg
                          width={56}
                          height={56}
                          viewBox="0 0 56 56"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g filter="url(#filter0_i_935_1589)">
                            <path
                              d="M8.53554 1.46446C9.47322 0.526783 10.745 0 12.0711 0H43.9289C45.255 0 46.5268 0.526784 47.4645 1.46447L54.5355 8.53554C55.4732 9.47322 56 10.745 56 12.0711V14V28V42V43.9289C56 45.255 55.4732 46.5268 54.5355 47.4645L47.4645 54.5355C46.5268 55.4732 45.255 56 43.9289 56H12.0711C10.745 56 9.47322 55.4732 8.53553 54.5355L1.46446 47.4645C0.526783 46.5268 0 45.255 0 43.9289V42V28V14V12.0711C0 10.745 0.526784 9.47322 1.46447 8.53553L8.53554 1.46446Z"
                              fill="#0F1C23"
                            />
                          </g>
                          <defs>
                            <filter
                              id="filter0_i_935_1589"
                              x={0}
                              y={0}
                              width={56}
                              height={56}
                              filterUnits="userSpaceOnUse"
                              colorInterpolationFilters="sRGB"
                            >
                              <feFlood
                                floodOpacity={0}
                                result="BackgroundImageFix"
                              />
                              <feBlend
                                mode="normal"
                                in="SourceGraphic"
                                in2="BackgroundImageFix"
                                result="shape"
                              />
                              <feColorMatrix
                                in="SourceAlpha"
                                type="matrix"
                                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                                result="hardAlpha"
                              />
                              <feOffset />
                              <feGaussianBlur stdDeviation="3.5" />
                              <feComposite
                                in2="hardAlpha"
                                operator="arithmetic"
                                k2={-1}
                                k3={1}
                              />
                              <feColorMatrix
                                type="matrix"
                                values="0 0 0 0 0.258824 0 0 0 0 0.890196 0 0 0 0 0.47451 0 0 0 0.7 0"
                              />
                              <feBlend
                                mode="normal"
                                in2="shape"
                                result="effect1_innerShadow_935_1589"
                              />
                            </filter>
                          </defs>
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="swiper-slide gallery-card style2">
                  <div className="gallery-card-img">
                    <img src="assets/img/gallery/gallery_3_1.jpg" alt="img" />
                    <div className="img-overlay icon-masking">
                      <span
                        className="mask-icon"
                        data-mask-src="assets/img/gallery/gallery3_shape.jpg"
                      />{" "}
                      <img
                        src="assets/img/gallery/gallery3_shape.jpg"
                        alt="img"
                      />
                    </div>
                  </div>
                  <div className="gallery-content">
                    <div className="media-body">
                      <span className="gallery-card-subtitle">Video Game</span>
                      <h3 className="gallery-card-title">
                        <a href="game-details.html">Hunter of The Fire Man</a>
                      </h3>
                    </div>
                    <a
                      href="assets/img/gallery/gallery_3_1.jpg"
                      className="play-btn popup-image style6"
                    >
                      <i className="fa-solid fa-plus" />
                      <div className="icon-shape">
                        <svg
                          width={56}
                          height={56}
                          viewBox="0 0 56 56"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g filter="url(#filter0_i_935_1589)">
                            <path
                              d="M8.53554 1.46446C9.47322 0.526783 10.745 0 12.0711 0H43.9289C45.255 0 46.5268 0.526784 47.4645 1.46447L54.5355 8.53554C55.4732 9.47322 56 10.745 56 12.0711V14V28V42V43.9289C56 45.255 55.4732 46.5268 54.5355 47.4645L47.4645 54.5355C46.5268 55.4732 45.255 56 43.9289 56H12.0711C10.745 56 9.47322 55.4732 8.53553 54.5355L1.46446 47.4645C0.526783 46.5268 0 45.255 0 43.9289V42V28V14V12.0711C0 10.745 0.526784 9.47322 1.46447 8.53553L8.53554 1.46446Z"
                              fill="#0F1C23"
                            />
                          </g>
                          <defs>
                            <filter
                              id="filter0_i_935_1589"
                              x={0}
                              y={0}
                              width={56}
                              height={56}
                              filterUnits="userSpaceOnUse"
                              colorInterpolationFilters="sRGB"
                            >
                              <feFlood
                                floodOpacity={0}
                                result="BackgroundImageFix"
                              />
                              <feBlend
                                mode="normal"
                                in="SourceGraphic"
                                in2="BackgroundImageFix"
                                result="shape"
                              />
                              <feColorMatrix
                                in="SourceAlpha"
                                type="matrix"
                                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                                result="hardAlpha"
                              />
                              <feOffset />
                              <feGaussianBlur stdDeviation="3.5" />
                              <feComposite
                                in2="hardAlpha"
                                operator="arithmetic"
                                k2={-1}
                                k3={1}
                              />
                              <feColorMatrix
                                type="matrix"
                                values="0 0 0 0 0.258824 0 0 0 0 0.890196 0 0 0 0 0.47451 0 0 0 0.7 0"
                              />
                              <feBlend
                                mode="normal"
                                in2="shape"
                                result="effect1_innerShadow_935_1589"
                              />
                            </filter>
                          </defs>
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="swiper-slide gallery-card style2">
                  <div className="gallery-card-img">
                    <img src="assets/img/gallery/gallery_3_2.jpg" alt="img" />
                    <div className="img-overlay icon-masking">
                      <span
                        className="mask-icon"
                        data-mask-src="assets/img/gallery/gallery3_shape.jpg"
                      />{" "}
                      <img
                        src="assets/img/gallery/gallery3_shape.jpg"
                        alt="img"
                      />
                    </div>
                  </div>
                  <div className="gallery-content">
                    <div className="media-body">
                      <span className="gallery-card-subtitle">Video Game</span>
                      <h3 className="gallery-card-title">
                        <a href="game-details.html">Jedi Fallen Order</a>
                      </h3>
                    </div>
                    <a
                      href="assets/img/gallery/gallery_3_2.jpg"
                      className="play-btn popup-image style6"
                    >
                      <i className="fa-solid fa-plus" />
                      <div className="icon-shape">
                        <svg
                          width={56}
                          height={56}
                          viewBox="0 0 56 56"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g filter="url(#filter0_i_935_1589)">
                            <path
                              d="M8.53554 1.46446C9.47322 0.526783 10.745 0 12.0711 0H43.9289C45.255 0 46.5268 0.526784 47.4645 1.46447L54.5355 8.53554C55.4732 9.47322 56 10.745 56 12.0711V14V28V42V43.9289C56 45.255 55.4732 46.5268 54.5355 47.4645L47.4645 54.5355C46.5268 55.4732 45.255 56 43.9289 56H12.0711C10.745 56 9.47322 55.4732 8.53553 54.5355L1.46446 47.4645C0.526783 46.5268 0 45.255 0 43.9289V42V28V14V12.0711C0 10.745 0.526784 9.47322 1.46447 8.53553L8.53554 1.46446Z"
                              fill="#0F1C23"
                            />
                          </g>
                          <defs>
                            <filter
                              id="filter0_i_935_1589"
                              x={0}
                              y={0}
                              width={56}
                              height={56}
                              filterUnits="userSpaceOnUse"
                              colorInterpolationFilters="sRGB"
                            >
                              <feFlood
                                floodOpacity={0}
                                result="BackgroundImageFix"
                              />
                              <feBlend
                                mode="normal"
                                in="SourceGraphic"
                                in2="BackgroundImageFix"
                                result="shape"
                              />
                              <feColorMatrix
                                in="SourceAlpha"
                                type="matrix"
                                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                                result="hardAlpha"
                              />
                              <feOffset />
                              <feGaussianBlur stdDeviation="3.5" />
                              <feComposite
                                in2="hardAlpha"
                                operator="arithmetic"
                                k2={-1}
                                k3={1}
                              />
                              <feColorMatrix
                                type="matrix"
                                values="0 0 0 0 0.258824 0 0 0 0 0.890196 0 0 0 0 0.47451 0 0 0 0.7 0"
                              />
                              <feBlend
                                mode="normal"
                                in2="shape"
                                result="effect1_innerShadow_935_1589"
                              />
                            </filter>
                          </defs>
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
                <div className="swiper-slide gallery-card style2">
                  <div className="gallery-card-img">
                    <img src="assets/img/gallery/gallery_3_3.jpg" alt="img" />
                    <div className="img-overlay icon-masking">
                      <span
                        className="mask-icon"
                        data-mask-src="assets/img/gallery/gallery3_shape.jpg"
                      />{" "}
                      <img
                        src="assets/img/gallery/gallery3_shape.jpg"
                        alt="img"
                      />
                    </div>
                  </div>
                  <div className="gallery-content">
                    <div className="media-body">
                      <span className="gallery-card-subtitle">Video Game</span>
                      <h3 className="gallery-card-title">
                        <a href="game-details.html">Genshin Impact Game</a>
                      </h3>
                    </div>
                    <a
                      href="assets/img/gallery/gallery_3_3.jpg"
                      className="play-btn popup-image style6"
                    >
                      <i className="fa-solid fa-plus" />
                      <div className="icon-shape">
                        <svg
                          width={56}
                          height={56}
                          viewBox="0 0 56 56"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g filter="url(#filter0_i_935_1589)">
                            <path
                              d="M8.53554 1.46446C9.47322 0.526783 10.745 0 12.0711 0H43.9289C45.255 0 46.5268 0.526784 47.4645 1.46447L54.5355 8.53554C55.4732 9.47322 56 10.745 56 12.0711V14V28V42V43.9289C56 45.255 55.4732 46.5268 54.5355 47.4645L47.4645 54.5355C46.5268 55.4732 45.255 56 43.9289 56H12.0711C10.745 56 9.47322 55.4732 8.53553 54.5355L1.46446 47.4645C0.526783 46.5268 0 45.255 0 43.9289V42V28V14V12.0711C0 10.745 0.526784 9.47322 1.46447 8.53553L8.53554 1.46446Z"
                              fill="#0F1C23"
                            />
                          </g>
                          <defs>
                            <filter
                              id="filter0_i_935_1589"
                              x={0}
                              y={0}
                              width={56}
                              height={56}
                              filterUnits="userSpaceOnUse"
                              colorInterpolationFilters="sRGB"
                            >
                              <feFlood
                                floodOpacity={0}
                                result="BackgroundImageFix"
                              />
                              <feBlend
                                mode="normal"
                                in="SourceGraphic"
                                in2="BackgroundImageFix"
                                result="shape"
                              />
                              <feColorMatrix
                                in="SourceAlpha"
                                type="matrix"
                                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                                result="hardAlpha"
                              />
                              <feOffset />
                              <feGaussianBlur stdDeviation="3.5" />
                              <feComposite
                                in2="hardAlpha"
                                operator="arithmetic"
                                k2={-1}
                                k3={1}
                              />
                              <feColorMatrix
                                type="matrix"
                                values="0 0 0 0 0.258824 0 0 0 0 0.890196 0 0 0 0 0.47451 0 0 0 0.7 0"
                              />
                              <feBlend
                                mode="normal"
                                in2="shape"
                                result="effect1_innerShadow_935_1589"
                              />
                            </filter>
                          </defs>
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
              <div className="slider-pagination" />
            </div>
          </div>
        </div>
      </div>
      <section className="space-bottom">
        <div className="container">
          <div className="cta-wrap3">
            <div className="row gx-0 gy-40 align-items-center flex-row-reverse">
              <div className="col-xl-7">
                <div
                  className="cta-thumb3-1 custom-anim-left wow"
                  data-wow-duration="1.5s"
                  data-wow-delay="0.1s"
                >
                  <img src="assets/img/normal/cta3-1.png" alt="img" />
                </div>
              </div>
              <div className="col-xl-5">
                <div
                  className="title-area mb-0 custom-anim-left wow"
                  data-wow-duration="1.5s"
                  data-wow-delay="0.1s"
                >
                  <span className="sub-title style3">
                    <span className="sub-title-shape icon-masking">
                      <span
                        className="mask-icon"
                        data-mask-src="assets/img/bg/section-title-bg.svg"
                      />{" "}
                    </span>
                    Explore a New Dimension
                  </span>
                  <h2 className="sec-title mb-0">
                    Ready to unlock your potentials in a world of fun
                  </h2>
                  <p className="mt-20 mb-30">
                    The rise of mobile gaming has significantly expanded the
                    gaming audience, reaching a broader demographic. It has also
                    influenced game design
                  </p>
                  <a href="contact.html" className="th-btn">
                    JOIN COMMUNITY{" "}
                    <i className="fa-solid fa-arrow-right ms-2" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="client-area-1 overflow-hidden space">
        <div className="container-fluid p-0">
          <div
            className="swiper th-slider client-slider1"
            data-slider-options='{"breakpoints":{"0":{"slidesPerView":2},"400":{"slidesPerView":"2"},"768":{"slidesPerView":"3"},"992":{"slidesPerView":"4"},"1200":{"slidesPerView":"7"},"1300":{"slidesPerView":"9"}}, "spaceBetween": "0", "loop": "true"}'
          >
            <div className="swiper-wrapper">
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-1.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-2.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-3.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-4.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-5.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-6.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-7.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-8.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-9.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-1.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-2.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-3.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-4.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-5.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-6.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-7.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-8.png" alt="Image" />
                </a>
              </div>
              <div className="swiper-slide">
                <a href="#" className="client-card">
                  <img src="assets/img/client/1-9.png" alt="Image" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="subscribe-area-1 position-relative z-index-common"
        data-pos-for=".footer-wrapper"
        data-sec-pos="bottom-half"
      >
        <div className="container">
          <div
            className="subscribe-wrap1"
            data-bg-src="assets/img/bg/subscribe1-bg-shape.png"
          >
            <div className="row align-items-center gy-30">
              <div className="col-xl-6">
                <div className="title-area mb-0 text-xl-start text-center">
                  <h2 className="sec-title">Subscribe For Our Newsletter</h2>
                  <p className="sec-text mt-25">
                    Connect With Us For Gaming Update.
                  </p>
                </div>
              </div>
              <div className="col-xl-6">
                <form className="newsletter-form">
                  <div className="form-group">
                    <input
                      className="form-control"
                      type="email"
                      placeholder="Enter Email Address.."
                      required
                    />{" "}
                    <button type="submit" className="th-btn">
                      SUBSCRIBE NOW <i className="far fa-arrow-right ms-2" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
