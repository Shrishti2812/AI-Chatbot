import { useState } from "react";

type Chatmessage={
    sender:"ai"|"user";
    message:string;
  }
  type GeminiPart = {
  text?: string;
};

type GeminiContent = {
  parts?: GeminiPart[];
};

type GeminiCandidate = {
  content?: GeminiContent;
};

type GeminiResponse = {
  candidates?: GeminiCandidate[];
};

type GeminiRequest={
  contents:{
    parts:{
      text:string
    }[]
  }[]
}
export default function AIChatbot() {
  
    const [input, setInput] = useState("");
    const [chatHistory, setChatHistory] = useState<Chatmessage[]>([]);
    const [isLoading,setIsLoading]=useState<boolean>(false);
    const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
    //Function to handle the submit btn
    const handleSubmit = async () => {
        if(!input.trim())return;
        const userMessage:string = input;
         setChatHistory(prev=>[...prev, { sender: "user", message: userMessage

          }]);
        setInput("");
try{
  setIsLoading(true);
  const requestBody: GeminiRequest={
    contents:[{
      parts:[ 
{text:userMessage}
     ]
    }]
  }
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${API_KEY}`, 
           { method: "POST",
            headers:{ "Content-Type": "application/json",
            },
            body: JSON.stringify(requestBody) 
})
if (!res.ok) {
  throw new Error(`API Error: ${res.status}`);
}
        const data: GeminiResponse = await res.json();
        console.log(data);
        const aiResponse = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response from AI";
        setChatHistory(prev=>[
            ...prev,
            {sender:"ai",message:aiResponse}]);
                
          }
          catch(error) { 
            const errormessage=error instanceof Error?error.message:"Unknown error"
         setChatHistory(prev=>[
            ...prev,
            {sender:"ai",message:errormessage}
        ]);
        console.log(error);}
      finally{
        setIsLoading(false);
      }
      };


return (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f3f4f6",
      padding: "24px",
      boxSizing: "border-box",
      fontFamily: "Inter, sans-serif"
    }}
  >
    <div
      style={{
        width: "100%",
        maxWidth: "900px",
        height: "90vh",
        background: "#ffffff",
        borderRadius: "18px",
        border: "1px solid #e5e7eb",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "18px 22px",
          borderBottom: "1px solid #e5e7eb",
          fontSize: "18px",
          fontWeight: "600",
          color: "#111827",
          background: "#fff"
        }}
      >
        AI Chat
      </div>

      {/* Chat Area */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          background: "#fafafa"
        }}
      >
        {chatHistory.map((entry, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent:
                entry.sender === "user"
                  ? "flex-end"
                  : "flex-start"
            }}
          >
            <div
              style={{
                maxWidth: "70%",
                padding: "12px 16px",
                borderRadius: "14px",
                background:
                  entry.sender === "user"
                    ? "#2563eb"
                    : "#ffffff",
                color:
                  entry.sender === "user"
                    ? "#ffffff"
                    : "#111827",
                border:
                  entry.sender === "ai"
                    ? "1px solid #e5e7eb"
                    : "none",
                fontSize: "14px",
                lineHeight: "1.6",

                /* Prevent UI stretching on large messages */
                overflowWrap: "break-word",
                wordBreak: "break-word",
                whiteSpace: "pre-wrap",
                overflowX: "auto",

                boxSizing: "border-box"
              }}
            >
              {entry.message}
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          padding: "16px",
          borderTop: "1px solid #e5e7eb",
          background: "#ffffff"
        }}
      >
        <input
          type="text"
          value={input}
          disabled={isLoading}
onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
  setInput(e.target.value)
}          placeholder="Type your message..."
          style={{
            flex: 1,
            padding: "12px 14px",
            borderRadius: "12px",
            border: "1px solid #d1d5db",
            outline: "none",
            fontSize: "14px",
            background: "#f9fafb",
            color: "#111827"
          }}
        />

        <button
          onClick={handleSubmit} disabled={isLoading}
          style={{
            padding: "12px 18px",
            borderRadius: "12px",
            border: "none",
            background: "#2563eb",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "600"
          }}
        >
      {isLoading ? "Thinking..." : "Send"}
        </button>
      </div>
    </div>
  </div>
);
}