import User from "./models/User.model.js";

export async function getUsers(filter) {
    const users = await User.find(filter).lean();

    return users;
}

export async function createUser(name, username, password) {
    const user = new User({name, username, password});

    await user.save();

    return user;
}
