import logo from './logo.svg';
import './App.css';
import Navbar from "./components/Navbar";
import DashboardCards from "./components/DashboardCards";
import UsersTable from "./components/UsersTable";
import UserForm from "./components/UserForm";
import Pagination from "./components/Pagination";

function App() {
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <DashboardCards />
        <UsersTable />
        <Pagination />
        <UserForm />
      </div>
    </>
  );
}

export default App;
