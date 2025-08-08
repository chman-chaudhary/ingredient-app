import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Ingredients from "./pages/Ingredients";
import AddIngredient from "./pages/AddIngredient";
import ViewIngredient from "./pages/ViewIngredient";
import RedirectToIngredients from "./pages/RedirectToIngredients";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="ingredients" element={<Ingredients />} />
          <Route path="ingredients/:id" element={<ViewIngredient />} />
          <Route path="ingredients/add" element={<AddIngredient />} />
          <Route path="*" element={<RedirectToIngredients />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
