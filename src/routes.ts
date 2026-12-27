import type { RouteObject } from "react-router";
import App from "./App";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Notes from "./pages/Notes";
import NoteForm from "./pages/NoteForm";
import ProtectedRoute from "./components/ProtectedRoute";
import NotFound from "./pages/NotFound";

const routes = [
  { path: "/", Component: App },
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
