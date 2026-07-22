import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const FIELDS = {
    NAME: 'name',
    ROOM: 'room'
}

const Main = () => {
    const { NAME, ROOM } = FIELDS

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
            </div>
        </div>
    )
}

export default Main
