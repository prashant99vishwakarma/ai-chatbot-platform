import Sidebar from "../components/layout/Sidebar";
import ChatWindow from "../components/chat/ChatWindow";

const ChatPage = () => {
  return (
    <div className="flex h-screen bg-[#212121] text-white">
      <Sidebar />
      <ChatWindow />
    </div>
  );
};

export default ChatPage;