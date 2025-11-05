import RobotProfileImage from '../assets/robot.png'
import UserProfileImage from '../assets/profile-my.jpeg'
import LoadingImage from '../assets/loading-spinner.gif'
import dayjs from 'dayjs'
import './MessageDisplay.css'

export function MessageDisplay({ message, sender }) {
    return (
        <div className={sender === 'user' ? "chat-message-user" : "chat-message-robot"}>
            {sender == 'robot' && <img src={RobotProfileImage} className="chat-input-profile" />}
            <div className="chat-message-text">
                <div>{message === "Loading..." ? <img className="loading-image" src={LoadingImage} /> : message}</div>
                <div className="message-time">{dayjs().format('h:mma')}</div>
            </div>
            {sender == 'user' && <img src={UserProfileImage} className="chat-input-profile" />}
        </div>

    )
}