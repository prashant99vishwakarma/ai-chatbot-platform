const Message = ({ message }) => {
  return (
    <div
      className={`mb-6 flex ${
        message.sender === "user" ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-2xl px-5 py-4 rounded-2xl ${
          message.sender === "user"
            ? "bg-[#757171]"
            : "bg-[#2f2f2f]"
        }`}
      >
        {message.text}
      </div>
    </div>
  );
};

export default Message;