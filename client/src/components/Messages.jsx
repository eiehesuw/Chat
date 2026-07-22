import React from 'react'

const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    return `${hours}:${minutes.toString().padStart(2, '0')}`;
};
const Messages = ({ messages, name }) => {
    return (
        <div>
            {messages.map((message, i) => {
                const isMe = message.user.name.trim().toLowerCase() === name.trim().toLowerCase()
                const className = isMe ? 'message-right' : 'message-left'
                return (
                    <div key={i} className={`message_body ${className}`}>
                        <p className='message_header'>{message.user.name}</p>
                        <span className='message_text'>{message.message} 
                            <span className='message_timestamp'>{formatTimestamp(message.timestamp)}</span>
                        </span>
                    </div>
                )
            })}
        </div>
    );
};

export default Messages
