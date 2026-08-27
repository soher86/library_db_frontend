import { Route, Routes } from "react-router-dom";
import "./App.css";
import MainLayout from "./components/layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import Library from "./pages/Library";
import Operations from "./pages/Operations";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import { Toaster } from "react-hot-toast";
import Categories from "./pages/Categories";
import Authors from "./pages/Authors";
import AllBorrowers from "./pages/Borrowers/AllBorrowers";
import AddBorrower from "./pages/Borrowers/AddBorrower";
import BorrowingsPage from "./pages/BorrowingsPage";
import EditBorrower from "./pages/Borrowers/EditBorrower";

function App() {
  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="library" element={<Library />} />
          <Route path="users" element={<Users />} />
          <Route path="settings" element={<Settings />} />
          <Route path="categories" element={<Categories/>} />
          <Route path="authors" element={<Authors/>} />
          <Route path="borrowers" element={<AllBorrowers/>} />
          <Route path="borrowings" element={<BorrowingsPage/>} />
          <Route path="borrowers/create" element={<AddBorrower/>} />
          <Route path="borrowers/:id/edit" element={<EditBorrower/>} />
          {/* <Route path="borrowers/:id" element={<BorrowerDetails />} /> */}
        </Route>
      </Routes>
    </>
  );
}

export default App;
