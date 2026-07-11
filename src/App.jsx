import { useState } from 'react'
import { ChatInput } from './components/ChatInput';
import { ChatMessages } from './components/ChatMessages';
import './App.css'


function App() {
  const [chatMessages, setChatMessages] = useState([
    {
      message: 'Hello chatbot',
      sender: 'user',
      id: 'id1',
    },
    {
      message: 'How can i help you ??',
      sender: 'bot',
      id: 'id2',
    },
    {
      message: "Can you get me today's date ?",
      sender: 'user',
      id: 'id3',
    },
    {
      message: 'Today is july 4 2026.',
      sender: 'bot',
      id: 'id4',
    },
  ]);

  // const chatMessages = array[0];
  // const setChatMessages = array[1];

  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App
