const ChatInput = ({ input, setInput, sendMessage }) => {
  return (
    <div className="border-t border-gray-700 p-5">
      <div className="max-w-4xl mx-auto flex items-center gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Message ChatGPT..."
          className="flex-1 bg-[#2f2f2f] text-white placeholder-gray-400 rounded-xl px-5 py-4 outline-none"
        />

        <button
          onClick={sendMessage}
          className="bg-white text-black px-6 py-4 rounded-xl hover:bg-gray-200 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatInput;