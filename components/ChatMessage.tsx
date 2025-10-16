
import React from 'react';
import { ChatRole } from '../types';
import type { Message } from '../types';
import { EinsteinAvatar } from './EinsteinAvatar';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isModel = message.role === ChatRole.MODEL;

  return (
    <div className={`flex items-start gap-3 my-4 ${!isModel && 'justify-end'}`}>
      {isModel && <EinsteinAvatar />}
      <div className={`bubble ${isModel ? 'bubble--model serif-elegant' : 'bubble--user sans-modern'}`}>
        <p className={`text-sm whitespace-pre-wrap ${isModel ? 'text-gray-800' : 'text-gray-900'}`}>{message.text}</p>
      </div>
    </div>
  );
};
