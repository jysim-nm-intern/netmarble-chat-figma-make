import { createBrowserRouter } from "react-router";
import NicknamePage from "./pages/NicknamePage";
import ChatListPage from "./pages/ChatListPage";
import ChatRoomPage from "./pages/ChatRoomPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: NicknamePage,
  },
  {
    path: "/chats",
    Component: ChatListPage,
  },
  {
    path: "/chat/:roomId",
    Component: ChatRoomPage,
  },
]);
