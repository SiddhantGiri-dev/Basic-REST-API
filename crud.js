import User from "./models/User.model.js";

export async function getUsers (filter) {
    const users = await User.find(filter).lean();

    return users;
}

export async function getUser (username) {
    const user = await User.findOne({username}).lean();

    return user;
}

export async function createUser (name, username, password) {
    let user = new User({name, username, password});

    user = await user.save();

    return user;
}

export async function updateUser (username, data) {
    const result = await User.updateOne({username}, data).lean();

    return result;
}


export async function deleteUser (username) {
    const result = await User.deleteOne({username});

    return result;
}
