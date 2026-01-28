function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <a className="navbar-brand" href="/">Admin Dashboard</a>

        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navmenu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navmenu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link active" href="/">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/">Users</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/">Settings</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;
