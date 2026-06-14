import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

const students = [
  { id: 1, name: "Akash", rollNo: "101" },
  { id: 2, name: "Ravi", rollNo: "102" },
  { id: 3, name: "Priya", rollNo: "103" },
  { id: 4, name: "Meena", rollNo: "104" },
  { id: 5, name: "Karthik", rollNo: "105" },
];

function StudentList() {
  const { favourites, addFavourite } = useContext(StudentContext);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Student List
      </h1>

      <div className="grid gap-4">
        {students.map((student) => {
          const isFavourite = favourites.some(
            (fav) => fav.id === student.id
          );

          return (
            <div
              key={student.id}
              className="bg-white shadow-md p-4 rounded-lg"
            >
              <h2 className="text-xl font-semibold">
                {student.name}
              </h2>

              <p className="text-gray-600">
                Roll No: {student.rollNo}
              </p>

              <button
                onClick={() => addFavourite(student)}
                disabled={isFavourite}
                className={`mt-3 px-4 py-2 rounded text-white transition ${
                  isFavourite
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-500 hover:bg-green-600"
                }`}
              >
                {isFavourite
                  ? "Added ✓"
                  : "Add to Favourite"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default StudentList;