import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Preloader from "./Common/Preloader";

function Games() {
  let [games, setGames] = useState([]);
  let [loading, setLoading] = useState(true);

  useEffect(() => {
    const url = "https://free-to-play-games-database.p.rapidapi.com/api/games";
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "d1cdc518d8mshf21c5dc9e4b20c4p11ad42jsn8a083e29935a",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    };

    fetch(url, options)
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setGames(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <Preloader />;
  }

  return (
    <>
      <div
        className="breadcumb-wrapper"
        style={{ backgroundImage: `url(${"../assets/img/bg/breadcumb-bg.jpg"})` }}
      >
        <div className="container">
          <div className="breadcumb-content">
            <h1 className="breadcumb-title">GAMES</h1>
            <ul className="breadcumb-menu">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>GAMES</li>
            </ul>
          </div>
        </div>
      </div>
      <section className="overflow-hidden space-top space-extra2-bottom">
        <div className="container">
          <div className="row gy-4">
            {games.map((game) => {
              return (
                <>
                  <div className="col-lg-4 col-md-6">
                    <div className="game-card style2">
                      <div className="game-card-img">
                        <Link to={`/gamedetails/${game.id}`}>
                          <img src={game.thumbnail} alt="game image" />
                        </Link>
                      </div>
                      <div className="game-card-details">
                        <div className="media-left">
                          <h3 className="box-title">
                            <Link to={`/gamedetails/${game.id}`}>
                              {game.title}
                            </Link>
                          </h3>
                          <p className="game-content">
                            Genre:
                            <span className="text-theme">{game.genre}</span>
                          </p>

                          <p className="game-content">
                            Realeas Date:
                            <span className="text-theme">
                              {game.release_date}
                            </span>
                          </p>

                          <p className="game-content">
                            Platform:
                            <span className="text-theme">{game.platform}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              );
            })}
          </div>
          <div className="pt-60 text-center">
            <div className="th-pagination">
              <ul>
                <li>
                  <a href="blog.html">
                    <span className="btn-border" /> 1
                  </a>
                </li>
                <li>
                  <a href="blog.html">
                    <span className="btn-border" /> 2
                  </a>
                </li>
                <li>
                  <a href="blog.html">
                    <span className="btn-border" /> 3
                  </a>
                </li>
                <li>
                  <a href="blog.html">
                    <span className="btn-border" />
                    <i className="far fa-arrow-right" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Games;
