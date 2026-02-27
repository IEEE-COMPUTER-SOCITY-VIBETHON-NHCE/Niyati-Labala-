import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import Discovery from "./pages/Discovery";
import Messages from "./pages/Messages";
import TeamBuilder from "./pages/TeamBuilder";
import Calendar from "./pages/Calendar";
import EventManagement from "./pages/EventManagement";
import DiscoverHobbies from "./pages/DiscoverHobbies";
import HobbyCommunity from "./pages/HobbyCommunity";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Onboarding },
      { path: "dashboard", Component: Dashboard },
      { path: "discovery", Component: Discovery },
      { path: "messages", Component: Messages },
      { path: "teams", Component: TeamBuilder },
      { path: "calendar", Component: Calendar },
      { path: "events/manage", Component: EventManagement },
      { path: "hobbies", Component: DiscoverHobbies },
      { path: "hobbies/:hobbyId", Component: HobbyCommunity },
      { path: "*", Component: NotFound },
    ],
  },
]);