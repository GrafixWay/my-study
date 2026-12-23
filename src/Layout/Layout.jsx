import Header from "../Header/Header";
import Nav from "../Nav/Nav";
import { Outlet } from "react-router";
export default function Layout() {
  return (
    <>
      <Header name="drxkmon" role="React-разработчик" />
      <Outlet />
      <Nav />
    </>
  );
}
