import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const RedirectToIngredients = () => {
  const navigate = useNavigate();

  useEffect(() => {
    navigate("/ingredients", { replace: true });
  }, [navigate]);

  return null;
};

export default RedirectToIngredients;
