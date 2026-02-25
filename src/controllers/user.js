import userModel from "../models/user.js";

export const createUser = async (req, res) => {
    try {
        const user = await userModel.create(req.body);
        return res.send(user);
    } catch (error) {
        return res.status(500).send({ message: error.message || 'Internal Server Error' });
    }
}

export const fetchUser = async (req, res) => {
    try {
        const user = await userModel.findById(req.user.id);
        return res.send(user);
    } catch (error) {
        return res.status(500).send({ message: error.message || 'Internal Server Error' });
    }
}

export const fetchUsers = async (req, res) => {
    try {
        const users = await userModel.find({});
        return res.send(users);
    } catch (error) {
        return res.status(500).send({ message: error.message || 'Internal Server Error' });
    }
}

export const modifyUser = async (req, res) => {
    try {
        const { userId } = req.params;
        const updatedUser = await userModel.findByIdAndUpdate(userId, { $set: req.body }, { new: true });
        return res.send(updatedUser);
    } catch (error) {
        return res.status(500).send({ message: error.message || 'Internal Server Error' });
    }
}

export const deleteUser = async (req, res) => {
    try {
        const { userId } = req.params;
        await userModel.findByIdAndDelete(userId);
        return res.sendStatus(200);
    } catch (error) {
        return res.status(500).send({ message: error.message || 'Internal Server Error' });
    }
}

