import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import View from "../components/View.jsx";
import { ChevronRight } from "lucide-react";

const ViewIngredient = () => {
  const [formData, setFormData] = useState();
  const { id } = useParams();

  useEffect(() => {
    // setFormData(ingredients[id]);
    const getIgredient = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/ingredients/${id}`);
        const data = await res.json();
        setFormData(data);
      } catch (err) {
        console.error("Failed to fetch ingredient:", err);
        setFormData(null);
      }
    };
    getIgredient();
  }, [id]);

  if (!formData) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="mx-6 space-y-8">
      <h4 className="text-primary font-semibold text-sm flex items-center">
        <Link to="/ingredients">Ingredients</Link>&nbsp;&nbsp;
        <ChevronRight />
        &nbsp;&nbsp;View Ingredient
      </h4>
      <View formData={formData} />
    </div>
  );
};

export default ViewIngredient;
