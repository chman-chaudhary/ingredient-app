import { useState, useEffect } from "react";
import axios from "axios";
import { BsPlus } from "react-icons/bs";
import {
  ArrowDownUp,
  ChevronLeft,
  ChevronRight,
  Download,
  Search,
} from "lucide-react";
import { Link } from "react-router-dom";

const Ingredients = () => {
  const itemsPerPage = 3;

  const [ingredients, setIngredients] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch data from backend
  useEffect(() => {
    const fetchIngredients = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:5000/api/ingredients");
        setIngredients(res.data);
      } catch (err) {
        setError("Failed to fetch ingredients", err);
      } finally {
        setLoading(false);
      }
    };

    fetchIngredients();
  }, []);

  const totalPages = Math.ceil(ingredients.length / itemsPerPage);
  const paginatedIngredients = ingredients.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  if (loading) {
    return <div className="text-center mt-20 text-gray-600">Loading...</div>;
  }

  if (error) {
    return <div className="text-center mt-20 text-red-500">{error}</div>;
  }

  return (
    <div className="h-screen w-full space-y-8 px-8">
      <h4 className="text-sm font-semibold text-primary">Ingredients</h4>
      <div className="p-6 bg-white rounded-xl shadow-md max-w-6xl mx-auto">
        <div className="flex items-center mb-4 h-fit">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-semibold">Ingredients List</h2>
            <div className="h-full flex items-center gap-1 bg-[#f4f4f5] rounded-lg p-2">
              <Search className="h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search here"
                className="text-primary focus:outline-none bg-transparent text-sm"
              />
            </div>
            <Link
              to={"/ingredients/add"}
              className="bg-[#f4f4f5] text-green-800 p-2 rounded-lg"
            >
              <BsPlus size={20} />
            </Link>
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <span className="bg-[#f4f4f5] px-1 py-2 rounded-lg">
              <Download className="h-4 text-primary" />
            </span>
            <span className="bg-[#f4f4f5] px-1 py-2 rounded-lg">
              <ArrowDownUp className="h-4 text-primary" />
            </span>
          </div>
        </div>

        <div className="w-full space-y-1">
          {/* Header */}
          <div className="flex font-semibold text-xs text-black px-4 border-b border-gray-200 pb-2">
            <div className="w-[25%]">Ingredients</div>
            <div className="w-[60%]">Description</div>
            <div className="w-[15%] text-right">Status</div>
          </div>

          {/* Rows */}
          {paginatedIngredients.map((item) => (
            <Link to={`/ingredients/${item._id}`} key={item._id}>
              <div className="flex rounded-xl py-3 px-4 items-center hover:bg-gray-100">
                <div className="w-[25%] text-sm flex items-center gap-3 overflow-hidden">
                  <input type="radio" name="ingredient" />
                  <img
                    src={item.generalInformation.image}
                    alt={item.generalInformation.ingredientName}
                    className="w-6 h-6 rounded-full"
                  />
                  <span className="font-medium text-green-900 truncate">
                    {item.generalInformation.ingredientName}
                  </span>
                </div>

                <div className="w-[60%] text-sm text-gray-700 font-medium truncate overflow-hidden whitespace-nowrap">
                  {item.generalInformation.description}
                </div>

                <div className="w-[15%] text-right">
                  <span
                    className={`${
                      item.generalInformation.status === "active"
                        ? "text-green-600"
                        : "text-red-600"
                    } text-xs font-bold capitalize`}
                  >
                    {item.generalInformation.status}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-end items-center mt-6">
          <div className="flex items-center gap-2">
            {/* Left Arrow */}
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1}
              className={`px-3 py-1 font-bold rounded-md ${
                page === 1
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-primary hover:bg-gray-100"
              }`}
            >
              <ChevronLeft />
            </button>

            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, i) => {
              const pageNum = i + 1;
              const isCurrent = page === pageNum;

              return (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`px-3 py-1 rounded-md border-2 ${
                    isCurrent
                      ? "border-primary text-gray-700 bg-white font-medium"
                      : "border-gray-300 text-gray-500 bg-white hover:bg-gray-100"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            {/* Right Arrow */}
            <button
              onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={page === totalPages}
              className={`px-3 py-1 font-bold rounded-md ${
                page === totalPages
                  ? "text-gray-400 cursor-not-allowed"
                  : "text-primary hover:bg-gray-100"
              }`}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ingredients;
