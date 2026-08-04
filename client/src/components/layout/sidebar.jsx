const Sidebar = () => {
  return (
    <div className="w-64 bg-[#171717] border-r border-gray-800 flex flex-col">

      <div className="p-4">
        <button className="w-full bg-[#2f2f2f] hover:bg-[#404040] rounded-lg py-3">
          + New Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2">

        <div className="p-3 rounded-lg hover:bg-[#2f2f2f] cursor-pointer">
          React Project
        </div>

        <div className="p-3 rounded-lg hover:bg-[#2f2f2f] cursor-pointer">
          AI Chatbot
        </div>

        <div className="p-3 rounded-lg hover:bg-[#2f2f2f] cursor-pointer">
          Tailwind Help
        </div>

      </div>

      <div className="border-t border-gray-800 p-4">
        <div className="font-semibold">Prashant</div>
      </div>

    </div>
  );
};

export default Sidebar;