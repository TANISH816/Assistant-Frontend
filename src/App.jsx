import { useState, useEffect, useRef } from 'react'
import { Chatbot } from 'supersimpledev'
import botImage from './icons/bot.png';
import userImage from './icons/user.png';
import './App.css'

function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState('');

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  function sendMessage() {
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID(),
      },
    ];
    setChatMessages(newChatMessages);

    const response = Chatbot.getResponse(inputText);

    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'bot',
        id: crypto.randomUUID(),
      },
    ]);

    console.log(response);
    setInputText('');
  }

  return (
    <div className="chat-input-container">
      <input
        placeholder="Send message"
        size="50"
        onChange={saveInputText}
        value={inputText}
        className="chat-input"
      />
      <button onClick={sendMessage} className="send-button">
        Send
      </button>
    </div>
  );
}

// function ChatMessage(props) {
function ChatMessage({ message, sender }) {
  // const message = props.message;
  // const sender = props.sender;

  // const { message,sender } = props;

  // if (sender === 'bot') {
  //   return (
  //     <div>
  //       <img src='./icons/bot.png' width="20px" height="20px" />
  //       <span>{message}</span>
  //     </div>
  //   );
  // }

  return (
    <div
      className={
        sender === 'user' ? 'chat-message-user' : 'chat-message-bot'
      }
    >
      {sender === 'bot' && (
        <img src={botImage} className = 'chat-image-profile'/>
      )}
      <div className = 'chat-message-text'>{message}</div>
      {sender === 'user' && (
        <img src={userImage} className = 'chat-image-profile'/>
      )}
    </div>
  );
}

function ChatMessages({ chatMessages }) {
  const chatMessagesRef = useRef(null);
  
  useEffect(() => {
    const containerElem = chatMessagesRef.current;

    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages]);


  return (
    <div
      className = 'chat-messages-container' 
      ref={chatMessagesRef}>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.id}
          />
        );
      })}
    </div>
  );
}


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
