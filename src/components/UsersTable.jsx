function UsersTable() {
  return (
    <div className="card mt-4">
      <div className="card-header fw-bold">
        Users List
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover mb-0">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Anitha</td>
              <td>anitha@gmail.com</td>
              <td><span className="badge bg-success">Active</span></td>
              <td>
                <button className="btn btn-sm btn-primary me-2">Edit</button>
                <button className="btn btn-sm btn-danger">Delete</button>
              </td>
            </tr>
            <tr>
              <td>2</td>
              <td>Rahul</td>
              <td>rahul@gmail.com</td>
              <td><span className="badge bg-warning">Pending</span></td>
              <td>
                <button className="btn btn-sm btn-primary me-2">Edit</button>
                <button className="btn btn-sm btn-danger">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default UsersTable;
