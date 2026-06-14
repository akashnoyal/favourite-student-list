import { Routes, Route, Link } from "react-router-dom";
import StudentList from "./pages/StudentList";
import FavouriteStudents from "./pages/FavouriteStudents";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4 flex gap-6">
        <Link to="/">Student List</Link>

        <Link to="/favourites">
          Favourite Students
        </Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={<StudentList />}
        />

        <Route
          path="/favourites"
          element={<FavouriteStudents />}
        />
      </Routes>
    </div>
  );
}

export default App;