import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Home } from "./pages/Home";
import { Post } from "./pages/Post";
import { About } from "./pages/About";
import { Lookbook } from "./pages/Lookbook";
import { Category } from "./pages/Category";
import { ScrollToTop } from "./components/ScrollToTop";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/dogs" element={<Category species="dogs" />} />
        <Route path="/category/cats" element={<Category species="cats" />} />
        <Route path="/lookbook" element={<Lookbook />} />
        <Route path="/photography" element={<Navigate to="/lookbook" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="/post/:slug" element={<Post />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
