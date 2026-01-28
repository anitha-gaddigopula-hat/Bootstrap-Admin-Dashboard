function DashboardCards() {
  return (
    <div className="row g-3 mt-3">
      <div className="col-md-3 col-sm-6">
        <div className="card text-bg-primary">
          <div className="card-body">
            <h5>Total Users</h5>
            <h3>120</h3>
          </div>
        </div>
      </div>

      <div className="col-md-3 col-sm-6">
        <div className="card text-bg-success">
          <div className="card-body">
            <h5>Orders</h5>
            <h3>75</h3>
          </div>
        </div>
      </div>

      <div className="col-md-3 col-sm-6">
        <div className="card text-bg-warning">
          <div className="card-body">
            <h5>Revenue</h5>
            <h3>₹45,000</h3>
          </div>
        </div>
      </div>

      <div className="col-md-3 col-sm-6">
        <div className="card text-bg-danger">
          <div className="card-body">
            <h5>Pending</h5>
            <h3>12</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
export default DashboardCards;
