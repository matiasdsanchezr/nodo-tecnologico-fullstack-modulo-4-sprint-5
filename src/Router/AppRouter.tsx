import { Route, Routes } from "react-router";
import { Home } from "../pages/Home";
import { Dashboard } from "../pages/Countries/Dashboard";
import { CreateCountry } from "../pages/Countries/Create";
import { EditCountry } from "../pages/Countries/Edit";
import { About } from "../pages/About";
import { NotFound } from "../pages/NotFound";

export const AppRouter = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/countries" element={<Dashboard />} />
        <Route path="/countries/create" element={<CreateCountry />} />
        <Route path="/countries/:id/edit" element={<EditCountry />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};
