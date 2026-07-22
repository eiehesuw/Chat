import React from 'react'
import { useEffect } from "react";
import { useState } from "react";
import { useLocation, useNavigate } from 'react-router-dom'
import io from 'socket.io-client'
import EmojiPicker from 'emoji-picker-react';

import icon from '../images/icon.png'
import Messages from './Messages';
const socket = io.connect('http://localhost:5000');

const Chat = () => {
    const { search } = useLocation();
    const navigate = useNavigate();
    const [params, setParams] = useState({ name: '', room: '' });
    const [state, setState] = useState([]);
    const [message, setMessage] = useState('');
    const [isOpen, setOpen] = useState(false);
    const [users, setUsers] = useState(0);

    useEffect(() => {
        const searchParams = Object.fromEntries(new URLSearchParams(search));
        setParams(searchParams);
        socket.emit('join', searchParams);
    }, [search]);

    useEffect(() => {
        socket.on("message", ({ data }) => {
            const { user, message, timestamp } = data;
            setState((_state) => ([..._state, { user, message, timestamp }]));
        });
    }, []);

    useEffect(() => {
        socket.on('room', ({ data: { users } }) => {
            setUsers(users.length);
        })
    }, []);

    const handleChange = ({ target: { value } }) => setMessage(value);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!message) return

        socket.emit('sendMessage', { message, params });

        setMessage('');
    }

    const emojiClick = ({ emoji }) => setMessage(`${message} ${emoji}`);

    const leftRoom = () => {
        socket.emit('leftRoom', { params });
        navigate('/');
    };

    console.log(params);
    
    return (
        <div className='container mx-auto py-4 flex flex-col h-screen'>
            <div className='flex justify-between items-center py-4'>
                <h2 className='text-xs font-thin'>{users} users in this room</h2>
                <h2 className='text-2xl font-bold'>{params.room}</h2>
                <button onClick={leftRoom}>Leave the room</button>
            </div>
            <div className='messages px-2'>
                <Messages messages={state} name={params.name} />
            </div>
            <form className='flex items-center py-2' onSubmit={handleSubmit}>
                <div className='w-full'>
                    <input
                        className="p-2 rounded w-full"
                        type="text"
                        name="message"
                        placeholder="What you want to say?"
                        onChange={handleChange}
                        value={message}
                        autoComplete="off"
                    />
                </div>
                <div className='emojies cursor-pointer relative'>
                    <img src={icon} alt="icon" onClick={() => setOpen(!isOpen)}/>
                    {isOpen && (
                        <div className='absolute bottom-[50px] right-0'>
                            <EmojiPicker onEmojiClick={emojiClick} />
                        </div>
                    )}
                </div>
                <div>
                    <input 
                        className="cursor-pointer"
                        type="submit"
                        value="Send"
                        onSubmit={handleSubmit}
                    />
                </div>
            </form>
        </div>
    )
}

export default Chat
