"use client";
import { useState, useRef, useEffect } from "react";
import { TiMicrophone } from "react-icons/ti";
import { IoIosArrowForward } from "react-icons/io";
import { TbMessageCircleFilled } from "react-icons/tb";
import { IoMdArrowDropup } from "react-icons/io";

const page = () => {
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const [theme, setTheme] = useState("Dark");
  const [themeOpen, setThemeOpen] = useState(false);
  // const [messages, setMessages] = useState(() => {
  //   const saved = localStorage.getItem("messages");
  //   return saved ? JSON.parse(saved) : [];
  // });
  const [start, setStart] = useState(() => {
    const saved = localStorage.getItem("messages");
    return saved ? JSON.parse(saved).length > 0 : false;
  });

  // const themes = [
  // { label: 'Dark', value: '#242424' },
  // { label: 'Light', value: '#d9d9d9' },
  // ];

  const themes = [
    { label: "Dark", value: "Dark" },
    { label: "Light", value: "Light" },
  ];

  const [messages, setMessages] = useState([
    { role: "user", content: "Привет, как дела?" },
    { role: "assistant", content: "Всё хорошо! Чем могу помочь?" },
    { role: "user", content: "Напиши код на JavaScript" },
    {
      role: "assistant",
      content: 'Конечно! Вот пример:\n\nconsole.log("Hello World")',
    },
  ]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    localStorage.setItem("messages", JSON.stringify(messages));
  }, [messages, loading]);

  const startListening = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("Браузер не поддерживает голосовой ввод");
      return;
    }
    const recognition = new SR();
    recognition.lang = "ru-RU";
    recognition.start();
    setListening(true);
    recognition.onresult = (e) => {
      setText(e.results[0][0].transcript);
      setListening(false);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
  };

  const log = async () => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setText("");
    setStart(true);
    setLoading(true);

    const res = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });
    const data = await res.json();
    setLoading(false);
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: data.reply },
    ]);
  };

  const clearChat = () => {
    setMessages([]);
    setStart(false);
    localStorage.removeItem("messages");
  };

  const Input = (
    <div
      className={`flex items-center gap-2 w-full rounded-2xl border border-white/10 px-3 py-2 md:px-4 md:py-3 bg-[#101774] 
      ${theme === "Dark" ? "bg-[#d9d9d9]" : "bg-[#242424]"}`}>
      <TiMicrophone
        size={20}
        color={listening ? "red" : "#6b7280"}
        className="cursor-pointer shrink-0"
        onClick={startListening}/>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && log()}
        type="text"
        className={`outline-none border-none flex-1 placeholder-gray-500  bg-transparent text-sm
          ${theme === "Dark" ? "text-black" : "text-gray-300"}
          `}
        placeholder="Ask whatever you want..."
      />
      <button
        onClick={log}
        className="bg-gray-500 rounded-xl p-1.5 md:p-2 cursor-pointer shrink-0 hover:opacity-80 transition">
        <IoIosArrowForward size={18} color="#fff" />
      </button>
    </div>
  );

  return (
    <div className={`min-h-screen flex flex-col bg-[${theme === "Dark" ? "#242424" : "#d9d9d9"}] transition-colors`}>
      {/* СТАРТОВЫЙ ЭКРАН */}
      <div
        className={`${start ? "hidden" : "flex"} flex-col flex-1 px-6 pt-16 md:px-20 md:pt-24 lg:px-40`}>
        <TbMessageCircleFilled
          color="white"
          className="bg-gray-500 p-2 rounded-lg"
          size={45}/>
        <p className={`text-2xl md:text-3xl  mt-5 font-medium
          ${theme === "Dark" ? "text-[#d9d9d9]" : "text-[#242424]"}`}>
          Hi there!
        </p>
        <p className={`text-3xl md:text-5xl  font-bold mt-3
          ${theme === "Dark" ? "text-[#d9d9d9]" : "text-[#242424]"}`}>
          What would you like to know?
        </p>
        <p className={`text-sm md:text-base /60 mt-4
          ${theme === "Dark" ? "text-[#d9d9d9]" : "text-[#242424]"}`}>
          Use one of the most common prompts below
          <br className="hidden md:block" /> or ask your own question
        </p>
        {/* Стартовый инпут */}
        <div className="mt-auto pb-26 w-full max-w-xl">{Input}</div>
      </div>

      {/* ЧАТ ЭКРАН */}
      <div className={`${start ? "flex" : "hidden"} flex-col flex-1`}>
        {/* Сообщения */}
        <div className="flex-1 overflow-y-auto px-4 pt-8 pb-32 md:px-0">
          <div className="max-w-2xl mx-auto w-full">
            {/* Например в шапке */}

            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex items-end gap-2 mb-5 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "assistant" && (
                  <div className={`flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#3e4afb] shrink-0 text-xl 
                  ${theme === "Dark" ? "bg-[#d9d9d9] text-black" : "bg-[#242424] text-white"}`}>
                    🤖
                  </div>
                )}

                <div
                  className={`max-w-[75%] md:max-w-[65%] rounded-2xl px-3 py-2 md:px-4 md:py-2 text-sm leading-relaxed
                  ${
                    msg.role === "user"
                      ? "bg-[#5661ff] rounded-br-sm"
                      : "bg-[#1a1f6e] rounded-bl-sm"}
                      ${theme === "Dark" ? "bg-[#d9d9d9] text-black" : "bg-[#242424] text-white"}`}>
                  {msg.content}
                </div>

                {msg.role === "user" && (
                  <div className={`flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-gray-600 shrink-0 text-xl
                  ${theme === "Dark" ? "bg-[#d9d9d9] text-black" : "bg-[#242424] text-white"}`}>
                    👤
                  </div>
                )}
              </div>
            ))}

            {/* Индикатор загрузки */}
            {loading && (
              <div className="flex items-end gap-2 justify-start mb-5">
                <div className={`flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#5661ff] shrink-0 text-xl
                ${theme === "Dark" ? "bg-[#d9d9d9] text-black" : "bg-[#242424] text-white"}`}>
                  🤖
                </div>
                <div className={`bg-[#1a1f6e] rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1 items-center
                ${theme === "Dark" ? "bg-[#d9d9d9] text-black" : "bg-[#242424] text-white"}`}>
                  <span
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  />
                  <span
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        </div>

        {/* Нижний инпут */}
        <div className={`fixed bottom-0 left-0 right-0 px-4 pb-5 md:pb-7 flex flex-col items-center gap-2 pt-4 
          ${theme === "Dark" ? "bg-gradient-to-t from-[#242424] via-[#242424]/80 to-transparent" : "bg-gradient-to-t from-[#d9d9d9] via-[#d9d9d9]/80 to-transparent"}`}>
          {/* Инпут */}
          <div className="w-full max-w-2xl ">{Input}</div>

          {/* Кнопки под инпутом */}
          <div className="flex items-center gap-2 w-full max-w-2xl">
            <button
              onClick={clearChat}
              className="text-gray-400 text-xs md:text-sm bg-red-800/70 cursor-pointer px-3 py-1.5 rounded-xl hover:bg-red-700 hover:text-white transition">
              Очистить
            </button>

            {/* Разделитель */}
            <div className="flex-1" />

            {/* Тема */}
            <div className="relative">
              <button
                onClick={() => setThemeOpen(!themeOpen)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs md:text-sm border border-white/10 cursor-pointer transition
                ${theme === "Dark" ? "bg-[#d9d9d9] text-black" : "bg-[#242424] text-white"}`}>
                {themes.find((t) => t.value === theme)?.label}
                <span
                  className={`transition-transform ${themeOpen ? "rotate-180" : ""}`}>
                  <IoMdArrowDropup />
                </span>
              </button>

              {themeOpen && (
                <div
                  className={`absolute bottom-full mb-2 right-0 border border-white/10 rounded-xl overflow-hidden z-10
                  ${theme === "Dark" ? "bg-[#d9d9d9] text-black" : "bg-[#242424]"}`}>
                  {themes.map((t) => (
                    <button
                      key={t.value}
                      onClick={() => {
                        setTheme(t.value);
                        setThemeOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 transition
                      ${theme === t.value ? "bg-white/20" : ""}`}>
                      {t.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
