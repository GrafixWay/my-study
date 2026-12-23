import UserList from "./UserList/UserList";
import Home from "./Home/Home";
import NotFound from "./NotFound/NotFound";
import UserPage from "./UserPage/UserPage";
import { Route, Routes } from "react-router";
import Layout from "./Layout/Layout";
import ContextDemo from "./Context/ContextDemo";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/context-demo" element={<ContextDemo />} />
        <Route path="/users/:id" element={<UserPage />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
