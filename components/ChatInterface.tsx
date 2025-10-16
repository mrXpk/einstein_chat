import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Chat } from '@google/genai';
import { ChatRole } from '../types';
import type { Message } from '../types';
import { createChatSession } from '../services/geminiService';
import { ChatMessage } from './ChatMessage';
import { SendIcon } from './icons/SendIcon';

const WELCOME_MESSAGE: Message = {
  role: ChatRole.MODEL,
  text: "Welcome! You’re now chatting with me, Albert Einstein. Ask me anything about my life, science, or how I see the universe. What is on your mind?",
};

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const chatSession = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initializeChat = useCallback(() => {
    const session = createChatSession();
    if (session) {
      chatSession.current = session;
      setMessages([WELCOME_MESSAGE]);
      setError(null);
    } else {
      setError("Failed to start a conversation. Please check your API Key and refresh the page.");
    }
  }, []);
  
  useEffect(() => {
    initializeChat();
  }, [initializeChat]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleResetChat = () => {
    initializeChat();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading || !chatSession.current) return;

    const userMessage: Message = { role: ChatRole.USER, text: userInput };
    setMessages((prev) => [...prev, userMessage]);
    setUserInput('');
    setIsLoading(true);
    setError(null);

    try {
      // Fix: The `sendMessage` method expects an object with a `message` property.
      const response = await chatSession.current.sendMessage({ message: userInput });
      const modelMessage: Message = { role: ChatRole.MODEL, text: response.text };
      setMessages((prev) => [...prev, modelMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage = "It seems there was a disturbance in the cosmos... I couldn't quite catch that. Please try again.";
      setError(errorMessage);
       setMessages((prev) => [...prev, { role: ChatRole.MODEL, text: errorMessage }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}
        {isLoading && (
          <div className="flex items-start gap-3 my-4">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0" />
            <div className="bubble bubble--model">
              <div className="typing text-gray-700">
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      {error && !chatSession.current && (
         <div className="p-4 text-center text-red-600 bg-red-100 border-t border-gray-200">
            {error}
         </div>
      )}

      <div className="p-4 bg-white/80 backdrop-blur-md border-t border-gray-200">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-end mb-2">
                <button 
                    onClick={handleResetChat} 
                  className="text-xs text-gray-500 hover:text-blue-600 transition-colors"
                    disabled={isLoading}
                >
                    Start New Chat
                </button>
            </div>
          <form onSubmit={handleSubmit} className="flex items-center gap-3">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
              placeholder="Ask Einstein anything…"
                disabled={isLoading || !chatSession.current}
              className="flex-1 px-4 py-2 text-sm input-rounded focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isLoading || !userInput.trim() || !chatSession.current}
              className="w-10 h-10 flex items-center justify-center rounded-full send-button disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <SendIcon className="w-5 h-5" />
              </button>
            </form>
          </div>
      </div>
    </div>
  );
};
