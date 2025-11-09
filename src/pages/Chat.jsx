import React, { useState, useRef, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Breadcrumbs from '../components/Breadcrumbs';
import { Send, Paperclip, Image as ImageIcon } from 'lucide-react';

const Chat = () => {
  const { id } = useParams();
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'counselor',
      name: 'Dr. Priya Sharma',
      text: 'Hello! How can I help you with your college selection?',
      time: '10:00 AM',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200'
    },
    {
      id: 2,
      sender: 'user',
      name: 'You',
      text: 'Hi! I\'m looking for good engineering colleges in Delhi.',
      time: '10:05 AM',
      avatar: null
    },
    {
      id: 3,
      sender: 'counselor',
      name: 'Dr. Priya Sharma',
      text: 'Great! Based on your profile, I would recommend IIT Delhi, DTU, and NSIT. Would you like to know more about any of these?',
      time: '10:07 AM',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200'
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      const message = {
        id: messages.length + 1,
        sender: 'user',
        name: 'You',
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        avatar: null
      };
      setMessages([...messages, message]);
      setNewMessage('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <div className="container mx-auto px-4 py-4">
        <Breadcrumbs items={[
          { label: 'Dashboard', path: '/dashboard' },
          { label: 'Chat', path: `/chat/${id}` }
        ]} />
      </div>

      <div className="flex-1 container mx-auto px-4 pb-6">
        <div className="bg-white rounded-lg shadow-md h-[calc(100vh-200px)] flex flex-col">
          {/* Chat Header */}
          <div className="border-b border-gray-200 p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200"
                alt="Counselor"
                className="h-10 w-10 rounded-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/40?text=U';
                }}
              />
              <div>
                <h3 className="font-semibold text-gray-800">Dr. Priya Sharma</h3>
                <p className="text-sm text-gray-500">Online</p>
              </div>
            </div>
            <Link
              to="/dashboard"
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Back to Dashboard
            </Link>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-2 max-w-[70%] ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  {message.avatar && (
                    <img
                      src={message.avatar}
                      alt={message.name}
                      className="h-8 w-8 rounded-full object-cover"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/32?text=U';
                      }}
                    />
                  )}
                  <div className={`rounded-lg p-3 ${message.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800'}`}>
                    {message.sender === 'counselor' && (
                      <p className="text-xs font-semibold mb-1">{message.name}</p>
                    )}
                    <p>{message.text}</p>
                    <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                      {message.time}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <div className="border-t border-gray-200 p-4">
            <form onSubmit={handleSend} className="flex items-center space-x-2">
              <button
                type="button"
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                <Paperclip className="h-5 w-5" />
              </button>
              <button
                type="button"
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                <ImageIcon className="h-5 w-5" />
              </button>
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Send className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;

