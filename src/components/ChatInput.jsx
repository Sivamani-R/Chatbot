import { useState } from 'react'
import { Chatbot } from 'supersimpledev'
import './ChatInput.css'


function ChatInput({ array, setChatMessages }) {
    const [loading, setLoading] = useState(false);
    const [inputText, setInputMessages] = useState('')
    function showMessage(event) {
        setInputMessages(event.target.value)
    }

    function showKeyDownMessage(event) {
        if (event.key === 'Enter') {
            setMessage();
        }
        else if (event.key === 'Escape') {
            setInputMessages('');
        }
    }


    async function setMessage() {
        if (loading || !inputText) {
            return
        }
        const curMessage = inputText;
        setInputMessages('');
        const newChatMessages = [...array,
        {
            message: curMessage,
            sender: "user",
            id: crypto.randomUUID()
        }
        ]
        setChatMessages([...newChatMessages, {
            message: "Loading...",
            sender: "robot",
            id: crypto.randomUUID()
        }]);
        setLoading(true);
        const response = await Chatbot.getResponseAsync(curMessage);
        setLoading(false);
        setChatMessages([...newChatMessages,
        {
            message: response,
            sender: 'robot',
            id: crypto.randomUUID()
        }
        ])
    }
    function clearMessage() {
        setChatMessages([]);
    }
    return (
        <div className="input-container">
            <input
                placeholder="Ask something to the chatbot"
                size="30"
                onChange={showMessage}
                value={inputText}
                onKeyDown={showKeyDownMessage}
                className="input-box"
            />
            <button onClick={setMessage}
                className="send-button">
                Send
            </button>
            <button onClick={clearMessage}
                className="clear-button">
                Clear
            </button>

        </div>

    )
}

export default ChatInput