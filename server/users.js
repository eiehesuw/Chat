const { trimString } = require("./utils");

let users = [];

const findUser = (user) => {
    const userName = trimString(user.name);
    const userRoom = trimString(user.room);

    return users.find((u) => trimString(u.name) === userName && trimString(u.room) === userRoom);
};

const addUser = (user) => {

    const isExist = findUser(user);

    !isExist && users.push(user);

    const currentUser = isExist || user;

    return { isExist: !!isExist, user: currentUser };
};

const getRoomUsers = (room) => {
    return users.filter((u) => u.room === room);
}

const removeUser = (user) => {
    const found = findUser(user);

    if (found) {
        users = users.filter((u) => !(u.name === found.name && u.room === found.room));
    };

    return found;
};

const getRooms = () => {
    return users.reduce((rooms, user) => {
        const existingRoom = rooms.find(
            (room) => room.name.toLowerCase() === user.room.toLowerCase()
        );

        if (existingRoom) {
            existingRoom.users.push(user);
            existingRoom.usersCount = existingRoom.users.length;

            return rooms;
        }

        rooms.push({
            name: user.room,
            users: [user],
            usersCount: 1
        });

        return rooms;
    }, []);
};

module.exports = { addUser, findUser, getRoomUsers, removeUser, getRooms }