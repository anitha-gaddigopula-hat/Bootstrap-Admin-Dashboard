function UserForm() {
  return (
    <div className="card mt-4">
      <div className="card-header fw-bold">
        Add New User
      </div>

      <div className="card-body">
        <form className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Name</label>
            <input type="text" className="form-control" placeholder="Enter name"/>
          </div>

          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" placeholder="Enter email"/>
          </div>

          <div className="col-md-6">
            <label className="form-label">Status</label>
            <select className="form-select">
              <option>Active</option>
              <option>Pending</option>
            </select>
          </div>

          <div className="col-12">
            <button className="btn btn-success">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default UserForm;
