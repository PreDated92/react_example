import { useState } from 'react'
import { ChatInput } from './components/ChatInput';
import { ChatMessages } from './components/ChatMessages';

import './App.css'

function App() {
  const [chatMessages, setChatMessages] = useState([{
      message: "hello chatbot",
      sender: "user",
      id: "1"
  }, {
      message: "hello how can i help you",
      sender: "robot",
      id: "2"
  }]);
  // const chatMessages = reactArray[0];
  // const setChatMessages = reactArray[1];            

  return (
      <div className="app-container">
          <ChatMessages 
              chatMessages={chatMessages}
          />
          <ChatInput 
              chatMessages={chatMessages}
              setChatMessages={setChatMessages}
          />
      </div>
  )
}

export default App
