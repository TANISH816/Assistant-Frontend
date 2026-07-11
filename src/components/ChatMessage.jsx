import botImage from '../icons/bot.png';
import userImage from '../icons/user.png';
import './ChatMessage.css'

export function ChatMessage({ message, sender }) {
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
