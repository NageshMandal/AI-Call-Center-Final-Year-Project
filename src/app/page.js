import Image from "next/image";
import ChatPage from "./chat/components/ChatPage";
import ChatLayout from "./chat/components/ChatLayout";
import NavBar from "@/component/NavBar";
import Login from "@/app/login/Login";

export default function Home() {
  return (
    <div>
      {/* <NavBar/>
      <ChatLayout/> */}
      <Login/>
    </div>
  );
}
