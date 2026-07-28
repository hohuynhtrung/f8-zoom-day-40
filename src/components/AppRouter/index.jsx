import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../../pages/Home/";
import NewTask from "../../pages/NewTask";
import EditTask from "../../pages/EditTask";

function AppRouter() {
  return (
    <BrowserRouter basename="/f8-zoom-day-40">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new-task" element={<NewTask />} />
        <Route path="/:id/edit" element={<EditTask />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
