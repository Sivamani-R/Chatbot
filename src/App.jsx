import { useState, useEffect } from 'react'
import { Chatbot } from 'supersimpledev'
import ChatInput from './components/ChatInput.jsx'
import { Message } from './components/Message.jsx'
import './App.css'

function App() {
  const [array, setChatMessages] = useState(
    JSON.parse(localStorage.getItem('messages')) || []
  )
  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(array))
  }, [array])
  useEffect(() => {
    Chatbot.addResponses({
      "Hey": "Hello! How can I help you?",
      "How is the weather today": "It is sunny.You can expect heavy rain in the evening",
      "What is you name": "My name is Enthiran",
      "What is a chatbot": "A chatbot is a computer that replies to human messages in a way that mimics a real human response",
      "What is 2+2": "2+2=4"
    })
  }, [])

  return (
    <div className="app-container">
      {array.length === 0 && (
        <p className="welcome-message">
          Welcome to the chatbot project! Send a message using the textbox.
        </p>
      )}
      <Message
        array={array} />
      <ChatInput
        array={array} setChatMessages={setChatMessages} />
    </div>
  )

}

export default App
