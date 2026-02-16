import { BrowserRouter, Routes, Route } from "react-router-dom";
import CategoryPage from "./components/CategoryPage";
import MealsPage from "./components/MealsPage";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<CategoryPage />} />
                <Route path="/meals/:category" element={<MealsPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
