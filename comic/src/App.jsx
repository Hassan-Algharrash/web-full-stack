import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import Header from "./components/SiteHeader.jsx";
import LoginPage from "./pages/loginPage.jsx";
import SignupPage from "./pages/signupPage.jsx";
import ComicsPage from "./pages/comicsPage.jsx";
import StartPage from "./pages/startPage.jsx";
import ProfilePage from "./pages/profilePage.jsx";
import AuthContextProvider from "./contexts/authContext.jsx";
import ProtectedRoutes from "./protectedRoutes.jsx";
import ComicDetailsPage from "./pages/comicDetailsPage.jsx";
import './App.css';

const App = () => {
  return (
    <BrowserRouter>
      <AuthContextProvider>
        <Header />
        <Routes>
          <Route path="/" element={< StartPage />} />
          <Route path="/login" element={< LoginPage />} />
          <Route path="/signup" element={< SignupPage />} />
          <Route path="/profile" element={< ProfilePage />} />
          <Route element={<ProtectedRoutes />}>
            <Route path="/comics" element={< ComicsPage />} />
            <Route path="/comics/:id" element={< ComicDetailsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthContextProvider>
    </BrowserRouter>
  );
};

export default App;