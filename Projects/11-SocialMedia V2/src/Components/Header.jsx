import { Link } from "react-router";
export default function Header() {
  return (
    <>
      <nav className="navbar sm:navbar-expand bg-1 fg-2">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Social Media V2
          </a>
          <button
            className="btn-icon navbar-toggler"
            type="button"
            data-bs-toggle="drawer"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" aria-hidden="true"></span>
          </button>
          <dialog
            className="drawer drawer-end"
            id="navbarNav"
            aria-labelledby="navbarNavLabel"
          >
            <div className="drawer-header">
              <h5 className="drawer-title" id="navbarNavLabel">
                Create Post
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="drawer"
                aria-label="Close"
              ></button>
            </div>
            <div className="drawer-body">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/createPost">
                    Create Post
                  </Link>
                </li>
              </ul>
            </div>
          </dialog>
        </div>
      </nav>
    </>
  );
}
