import type { RouteObject } from "react-router";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Notes from "./pages/Notes";
import NoteForm from "./pages/NoteForm";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import HomeRedirect from "./components/HomeRedirect";

const routes = [
  { path: "/", Component: HomeRedirect },
  { path: "/login", Component: Login },
  { path: "/register", Component: Register },
  {
    Component: ProtectedRoute,
    children: [
      { path: "/notes", Component: Notes },
      { path: "/notes/new", Component: NoteForm },
      { path: "/notes/:id/edit", Component: NoteForm },
    ],
  },
  { path: "*", Component: NotFound },
] satisfies RouteObject[];

export default routes;
