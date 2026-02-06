import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/user.png';
import './ChatMessage.css';

export function ChatMessage({ message , sender }) {
    // const message = props.message
    // const sender = props.sender
    // const { message , sender } = props

    // var html = null
    // if (sender === "robot") {
    //     html =
    //     <div>
    //         <img src={"robot.png"} width="50"/>
    //         { message }
    //     </div>
    // } else {
    //     html =
    //     <div>
    //         { message }
    //         <img src={"user.png"} width="50"/>
    //     </div>
    // }

    // return (
    //     html
    // );

    const containerClassName = sender === "user" 
        ? "chat-message-user" 
        : "chat-message-robot";

    const messagePicClassName = "chat-message-profile";

    return (
        <div className={containerClassName}>
            { sender === "robot" && 
                <img src={RobotProfileImage} className={messagePicClassName}/> 
            }
            <div className="chat-message-text">
                { message }
            </div>
            { sender === "user" && 
                <img src={UserProfileImage} className={messagePicClassName}/>
            }
        </div>
    );
}