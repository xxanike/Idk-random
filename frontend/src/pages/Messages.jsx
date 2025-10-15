import React, { useState } from 'react';
import { mockMessages, mockConversation } from '../mock';
import { Send, Smile, Heart, Info } from 'lucide-react';

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [messageText, setMessageText] = useState('');
  const [conversation, setConversation] = useState(mockConversation);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (messageText.trim() && selectedChat) {
      const newMessage = {
        id: Date.now().toString(),
        senderId: 'me',
        text: messageText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setConversation([...conversation, newMessage]);
      setMessageText('');
    }
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] md:h-screen">
      {/* Conversations List */}
      <div className={`${selectedChat ? 'hidden md:block' : 'block'} w-full md:w-96 border-r border-gray-200 bg-white`}>
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Messages</h2>
        </div>
        <div className="overflow-y-auto">
          {mockMessages.map((message) => (
            <div
              key={message.id}
              onClick={() => setSelectedChat(message)}
              className={`flex items-center space-x-3 p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                selectedChat?.id === message.id ? 'bg-gray-100' : ''
              }`}
            >
              <div className="relative">
                <img
                  src={message.avatar}
                  alt={message.username}
                  className="w-14 h-14 rounded-full object-cover"
                />
                {message.unread > 0 && (
                  <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {message.unread}
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{message.username}</p>
                <p className={`text-sm truncate ${
                  message.unread > 0 ? 'text-gray-900 font-semibold' : 'text-gray-500'
                }`}>
                  {message.lastMessage}
                </p>
                <p className="text-xs text-gray-400">{message.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className={`${selectedChat ? 'block' : 'hidden md:block'} flex-1 bg-white flex flex-col`}>
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setSelectedChat(null)}
                  className="md:hidden mr-2 text-gray-600"
                >
                  ←
                </button>
                <img
                  src={selectedChat.avatar}
                  alt={selectedChat.username}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-sm">{selectedChat.username}</p>
                  <p className="text-xs text-gray-500">Active now</p>
                </div>
              </div>
              <button className="text-gray-600 hover:text-gray-900">
                <Info className="w-6 h-6" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {conversation.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-end space-x-2 ${
                    msg.senderId === 'me' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.senderId !== 'me' && (
                    <img
                      src={selectedChat.avatar}
                      alt={selectedChat.username}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                  )}
                  <div
                    className={`max-w-xs px-4 py-2 rounded-2xl ${
                      msg.senderId === 'me'
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <button type="button" className="text-gray-500 hover:text-gray-700">
                  <Smile className="w-6 h-6" />
                </button>
                <input
                  type="text"
                  placeholder="Message..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-full outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                {messageText.trim() ? (
                  <button
                    type="submit"
                    className="text-blue-500 font-semibold hover:text-blue-700"
                  >
                    Send
                  </button>
                ) : (
                  <button type="button" className="text-gray-500 hover:text-gray-700">
                    <Heart className="w-6 h-6" />
                  </button>
                )}
              </div>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <div className="w-24 h-24 border-4 border-gray-900 rounded-full mb-6 flex items-center justify-center">
              <Send className="w-12 h-12" />
            </div>
            <h2 className="text-2xl font-semibold mb-2">Your Messages</h2>
            <p className="text-gray-500 mb-6">Send private photos and messages to a friend</p>
            <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200">
              Send Message
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;