import { MessageDisplay } from './MessageDisplay.jsx'
import { useAutoScroll } from './useAutoScroll.jsx'
import './Message.css'

export function Message({ array }) {
    const chatMessageRef = useAutoScroll(array);
    return (
        <div className="chat-message-container"
            ref={chatMessageRef}>
            {array.map((curMessage) => {
                return (
                    <MessageDisplay
                        message={curMessage.message}
                        sender={curMessage.sender}
                        key={curMessage.id} />
                )
            })}

        </div>
    )
}
