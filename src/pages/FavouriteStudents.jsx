import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function FavouriteStudents() {
  const { favourites, removeFavourite } =
    useContext(StudentContext);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Favourite Students
      </h1>

      {favourites.length === 0 ? (
        <p className="text-gray-500 text-lg">
          No favourite students added yet
        </p>
      ) : (
        favourites.map((student) => (
          <div
            key={student.id}
            className="bg-white shadow-md p-4 rounded-lg mb-4"
          >
            <h2 className="text-xl font-semibold">
              {student.name}
            </h2>

            <p>Roll No: {student.rollNo}</p>

            <button
              onClick={() =>
                removeFavourite(student.id)
              }
              className="mt-3 bg-red-500 text-white px-4 py-2 rounded"
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default FavouriteStudents;