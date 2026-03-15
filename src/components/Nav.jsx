import React from "react";

const Nav = () => {
  return (
    <>
      <nav className="nav">
        <div className="container">
          <div className="nav__content">
            <img src="/src/assets/img/logo.png" alt="" />

            <ul className="nav__list">
              <li><a href="" className="nav__item">Home</a></li>
              <li><a href="" className="nav__item">About</a></li>
              <li><a href="" className="nav__item">Contact</a></li>
            </ul>
          </div>
          <div className="nav__mobile">
            <ul className="nav__mobile-list">

              <li>
                <a href="" className="nav__mobile-link">
                <img src="/src/assets/img/home.png" alt="" />
                <div className="nav__mobile-word">Home</div>

                </a>
              </li>

              <li>
                <a href="" className="nav__mobile-link">
                <img src="/src/assets/img/info-us.png" alt="" />
                <div className="nav__mobile-word">Info</div>

                </a>
              </li>              

              <li>
                <a href="" className="nav__mobile-link">
                <img src="/src/assets/img/about-us.png" alt="" />
                <div className="nav__mobile-word">About</div>

                </a>
              </li>
              <li>
                <a href="" className="nav__mobile-link">
                <img src="/src/assets/img/calling.png" alt="" />
                <div className="nav__mobile-word">Contact</div>

                </a>
              </li>

            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Nav;
