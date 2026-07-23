import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import io from 'socket.io-client'

const socket = io.connect('http://localhost:5000')

const FIELDS = {
    NAME: 'name',
    ROOM: 'room'
}

const Main = () => {
    const { NAME, ROOM } = FIELDS
    const [rooms, setRooms] = useState([])

    useEffect(() => {
        const handleRoomsUpdate = ({ data }) => {
            setRooms(data)
        }

        const handleConnect = () => {
            socket.emit("getRooms")
        }

        socket.on("roomsUpdate", handleRoomsUpdate)
        socket.on("connect", handleConnect)

        if (socket.connected) {
            socket.emit("getRooms")
        }

        return () => {
            socket.off("roomsUpdate", handleRoomsUpdate)
            socket.off("connect", handleConnect)
        }
    }, [])

    const [values, setvalues] = useState({
        [NAME]: '',
        [ROOM]: ''
    })

    const handleChange = ({ target: { name, value } }) => {
        setvalues({
            ...values,
            [name]: value
        })
    }

    const handleClick = (e) => {
        const isDisabled = Object.values(values).some(value => !value)

        if (isDisabled) {
            e.preventDefault()
        }
    }


    return (
        <div className="container mx-auto px-4">
            <div className="mt-64 p-24 rounded-xl bg-slate-800 w-[520px] mx-auto">
                <h1 className="text-3xl font-bold text-white text-center">Join Room</h1>
                <form className='flex flex-col gap-4 mt-8 justify-center mx-auto'>
                    <input
                        className="p-2 rounded"
                        type="text"
                        name="name"
                        value={values[NAME]}
                        placeholder="Name"
                        onChange={handleChange}
                        autoComplete="off"
                        required
                    />
                    <input
                        className="p-2 rounded"
                        type="text"
                        name="room"
                        value={values[ROOM]}
                        placeholder="Room"
                        onChange={handleChange}
                        autoComplete="off"
                        required
                    />
                    <Link
                        onClick={handleClick}
                        to={`/chat?name=${values[NAME]}&room=${values[ROOM]}`}>
                        <button type="submit" className='font-bold bg-white px-4 py-2 rounded block mx-auto'>Join Chat</button>
                    </Link>
                </form>

                <h2 className="mt-8 text-2xl font-bold text-white text-center">Rooms</h2>
                {rooms.length === 0 ? (
                    <p className="mt-4 text-slate-400 text-center">There are no active rooms yet</p>
                ) : (
                    <ul className="mt-4 grid gap-3">
                        {rooms.map((room) => (
                            <li
                                key={room.name.toLowerCase()}
                                className="rounded-lg bg-slate-700 p-4 cursor-pointer"
                                onClick={() => setvalues((currentValues) => ({
                                    ...currentValues,
                                    [ROOM]: room.name
                                }))}
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <span className="font-bold text-white">{room.name}</span>
                                    <span className="text-sm text-slate-300">
                                        {room.usersCount} {room.usersCount === 1 ? 'participant' : 'participants'}
                                    </span>
                                </div>
                                <p className="mt-2 text-sm text-slate-300">
                                    {room.users.map((user) => user.name).join(', ')}
                                </p>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    )
}

export default Main
