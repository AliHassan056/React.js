import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { IoCartOutline } from "react-icons/io5";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
const Header = () => {
  const { itemsCount } = useSelector((store) => store.cart);
  const navigate = useNavigate();
  return (
    <>
      <nav className="navbar md:navbar-expand bg-1 fg-2">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <img onClick={()=>navigate('/')} width={"90px"} src="Icons/appIcon.png" alt="" />
          </a>
          <button
            className="btn-icon navbar-toggler"
            type="button"
            data-bs-toggle="drawer"
            data-bs-target="#navbarText"
            aria-controls="navbarText"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" aria-hidden="true"></span>
          </button>
          <dialog
            className="drawer drawer-end"
            id="navbarText"
            aria-labelledby="navbarTextLabel"
          >
            <div className="drawer-header">
              <h5 className="drawer-title" id="navbarTextLabel">
                Menu
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="drawer"
                aria-label="Close"
              ></button>
            </div>
            <div className="drawer-body">
              <ul className="navbar-nav me-auto mb-2 md:mb-0">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="#">
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Men{" "}
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Women
                  </a>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Kids
                  </a>
                </li>
              </ul>
              <span className="navbar-text" style={{ marginRight: "20px" }}>
                <button type="button" className="btn-solid  position-relative" onClick={()=>navigate('/cart')}>
                  <IoCartOutline size={30} />
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill border border-bg theme-danger">
                    {itemsCount}
                  </span>
                </button>
              </span>
            </div>
          </dialog>
        </div>
      </nav>
    </>
  );
};

export default Header;
