import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProductPage from "./pages/ProductPage";
import CategoryPage from "./pages/CategoryPage";
import SubcategoryPage from "./pages/SubcategoryPage";
import ContactPage from "./pages/ContactPage";
import AppLayout from "./layout/AppLayout";
import NotFound from "./pages/NotFound";
import SingleProductPage from "./pages/SingleProductPage";
import NewProductPage from "./pages/NewProductPage";
import UpdateProductPage from "./pages/UpdateProductPage";
import LoginPage from "./pages/LoginPage";



function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/product/:categorySlug" element={<CategoryPage />} />
          <Route path="/product/:categorySlug/:subcategorySlug" element={<SubcategoryPage />} />
          <Route path="/product/:categorySlug/:subcategorySlug/:productId" element={<SingleProductPage />} />
          <Route path="/new-product" element={<NewProductPage />} />
          <Route path="/update-product/:id" element={<UpdateProductPage />} />
          <Route path={import.meta.env.VITE_ADMIN_PAGE} element={<LoginPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
