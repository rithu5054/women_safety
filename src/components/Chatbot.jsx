import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

export const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hi! I'm your AI Safety Assistant. How can I help you stay safe today?", sender: "bot" }
    ]);
    const [input, setInput] = useState('');
    const chatEndRef = useRef(null);

    const getBotResponse = (input) => {
        const i = input.toLowerCase();
        if (i.includes("gandhipuram") && i.includes("rs puram")) {
            return "Yes, but stick to Avinashi Road. Avoid Ukadam. Estimated safety: 85/100.";
        }
        if (i.includes("night") && i.includes("route")) {
            return "At night, always use main roads. Ensure your phone is charged and share your live location.";
        }
        if (i.includes("safe places")) {
            return "Nearby safe havens: B2 Police Station, Gandhipuram 24/7 Pharmacy.";
        }
        if (i.includes("ukadam") && (i.includes("10") || i.includes("night"))) {
            return "No. Ukadam is a RED ZONE after 9 PM. Highly recommend finding an alternate route.";
        }
        return "I'm your AI Safety Assistant. Ask me about routes, safe places, or specific areas.";
    };

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = input.trim();
        setMessages(prev => [...prev, { text: userMsg, sender: "user" }]);
        setInput('');

        setTimeout(() => {
            const response = getBotResponse(userMsg);
            setMessages(prev => [...prev, { text: response, sender: "bot" }]);
        }, 600);
    };

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isOpen]);

    return (
        <div className="fixed bottom-16 lg:bottom-12 right-6 z-50">
            {/* Widget Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="bg-[#10B981] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform animate-pulse flex items-center justify-center gap-2"
                >
                    <Bot size={28} />
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className="bg-white w-80 sm:w-96 rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col h-[450px] animate-fade-in-up">
                    {/* Header */}
                    <div className="bg-[#0F172A] text-white p-4 flex justify-between items-center">
                        <h3 className="font-bold flex items-center gap-2"><Bot size={20} className="text-[#10B981]" /> AI Safety Assistant</h3>
                        <button onClick={() => setIsOpen(false)} className="hover:text-gray-300">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Chat History */}
                    <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 bg-gray-50">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.sender === 'user'
                                ? 'bg-[#10B981] text-white self-end rounded-br-none'
                                : 'bg-white border border-gray-200 text-gray-800 self-start rounded-bl-none shadow-sm'
                                }`}>
                                {msg.text}
                            </div>
                        ))}
                        <div ref={chatEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-3 bg-white border-t border-gray-100 flex gap-2 items-center">
                        <input
                            type="text"
                            className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-[#10B981]"
                            placeholder="Ask about safe routes..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        />
                        <button
                            onClick={handleSend}
                            className="bg-[#10B981] text-white p-2 text-sm rounded-full hover:bg-emerald-600 transition-colors"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
