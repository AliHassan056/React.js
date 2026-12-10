export default function Header({ selectedTab, setSelectedTab}) {
  const handleSelectedPost = (tab) => {

      setSelectedTab(tab);
  };
  return (
    <>
      <nav class="navbar md:navbar-expand bg-1">
        <div class="container-fluid">
          <a class="navbar-brand" href="#">
            SOCIAL MEDIA
          </a>
          <button
            class="btn-icon navbar-toggler"
            type="button"
            data-bs-toggle="drawer"
            data-bs-target="#navbarDrawer"
            aria-controls="navbarDrawer"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon" aria-hidden="true"></span>
          </button>
          <dialog
            class="drawer drawer-end"
            id="navbarDrawer"
            aria-labelledby="navbarDrawerLabel"
          >
            <div class="drawer-header">
              <h5 class="drawer-title" id="navbarDrawerLabel">
                Menu
              </h5>
              <button
                type="button"
                class="btn-close"
                data-bs-dismiss="drawer"
                aria-label="Close"
              ></button>
            </div>
            <div class="drawer-body mb-2 md:mb-0">
              <ul class="nav navbar-nav me-auto">
                <li class="nav-item">
                  <a
                    class={`nav-link ${selectedTab == "Home" ? "active" : ""}`}
                    aria-current="page"
                    href="#"
                    onClick={() => {
                      handleSelectedPost("Home");
                    }}
                  >
                    Posts
                  </a>
                </li>
                <li class="nav-item">
                  <a
                    class={`nav-link ${selectedTab == "Create Post" ? "active" : ""}`}
                    href="#"
                    onClick={() => {
                      handleSelectedPost("Create Post");
                    }}
                  >
                    Create Post
                  </a>
                </li>
              </ul>
              <form class="hstack gap-2" role="search">
                <input
                  class="form-control"
                  type="search"
                  placeholder="Search"
                  aria-label="Search"
                />
                <button
                  class="btn-solid btn-icon theme-secondary"
                  type="submit"
                >
                  <svg class="bi" width="16" height="16">
                    <use href="#search" />
                  </svg>
                </button>
              </form>
            </div>
          </dialog>
        </div>
      </nav>
    </>
  );
}
