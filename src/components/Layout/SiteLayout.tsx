import { Outlet } from "react-router-dom";
import { Footer } from "../Footer/Footer";
import { Header } from "../Header/Header";

export function SiteLayout() {
  return (
    <div className="pp-site">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
