import React, { useDebugValue, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function GameDetails() {
  let Location = useLocation();
  let id = Location.pathname.split("/")[2];

  let [gamedetails, setGameDetails] = useState({});

  const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`;
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "d1cdc518d8mshf21c5dc9e4b20c4p11ad42jsn8a083e29935a",
      "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
    },
  };

  useEffect(() => {
    fetch(url, options)
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        console.log(data);
        setGameDetails(data);
      });
  }, []);

  return (
    <div>
      <div
        className="breadcumb-wrapper"
        style={{backgroundImage: `url(${"../assets/img/bg/breadcumb-bg.jpg"})`}}
      >
        <div className="container">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">GAME DETAILS</h1>
            <ul className="breadcumb-menu">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>GAME DETAILS</li>
            </ul>
          </div>
        </div>
      </div>
      <section className="overflow-hidden space-top space-extra2-bottom">
        <div className="container">
          <div className="row gx-40">
            <div className="col-xxl-8 col-lg-7">
              <div className="page-single game-details-wrap">
                <div className="page-img mb-50">
                  <img
                    className="w-100"
                    src={gamedetails.thumbnail}
                    alt="img"
                  />
                </div>
                <div className="page-content">
                  <div className="game-title-wrap">
                    <h2 className="page-title text-white mb-0">
                      {gamedetails.title}
                    </h2>
                    {/* <div className="game-meta">
                      Game Genre:{" "}
                      <span className="text-theme">{gamedetails.genre}</span>
                    </div> */}
                  </div>
                  <p className="game-content">
                    Genre:
                    <span className="text-theme">{gamedetails.genre}</span>
                  </p>

                  <p className="game-content">
                    Realeas Date:
                    <span className="text-theme">
                      {gamedetails.release_date}
                    </span>
                  </p>

                  <p className="game-content">
                    Publisher:
                    <span className="text-theme">{gamedetails.publisher}</span>
                  </p>

                  <p className="game-content">
                    Platform:
                    <span className="text-theme">{gamedetails.platform}</span>
                  </p>
                  <p className="mb-30">{gamedetails.short_description}</p>
                </div>
              </div>
            </div>
            <div className="col-xxl-4 col-lg-5">
              <aside className="sidebar-area">
                <div className="widget">
                  <div className="widget-game-info">
                    <div className="player-logo">
                      <img src={gamedetails.thumbnail} alt="img" />
                    </div>

                    <h2>
                      <a
                        href={gamedetails.game_url}
                        className="game-info-title"
                      >
                        Play Now
                      </a>
                    </h2>

                    <div className="game-meta-list">
                      <span>{gamedetails.platform}</span>{" "}
                      <span>{gamedetails.genre}</span>{" "}
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default GameDetails;
