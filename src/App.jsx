import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transaction';
import AddTransaction from './pages/AddTransaction';
import Profile from './pages/Profile';
import TransactionDetail from './pages/TransactionDetail';

function App() {
  return (
    <BrowserRouter>

      <div className="min-h-screen bg-[#F9F6EE]">

        <nav className="bg-[#F63636] p-4 flex gap-4 text-white">

          <Link to="/">Dashboard</Link>

          <Link to="/transactions">
            Transactions
          </Link>

          <Link to="/add">
            Add
          </Link>

          <Link to="/profile">
            Profile
          </Link>

        </nav>

        <div className="p-6">

          <Routes>

            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="/transactions"
              element={<Transactions />}
            />

            <Route
              path="/add"
              element={<AddTransaction />}
            />

            <Route
              path="/profile"
              element={<Profile />}
            />

            <Route
              path="/transactions/:id"
              element={<TransactionDetail />}
            />

          </Routes>

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;

    