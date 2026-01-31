import { Socket, Server as SocketIOServer } from "socket.io";
import Users from "../modals/Users.ts";
import { generateToken } from "../utils/tokens.ts";

export function registerUserEvents(io: SocketIOServer, socket: Socket) {
    socket.on("testSocket", (data) => {
        socket.emit("testSocket", { msg: "its working!!!" });
    });
    socket.on("updateProfile", async (data: { name?: string; avatar?: string }) => {
        const userId = socket.data.userId;
        if (!userId) {
            return socket.emit('updateProfile', {
                success: false,
                msg: "Unauthorized"
            });
        }

        try {
            const updatedUser = await Users.findByIdAndUpdate(
                userId,
                { name: data.name, avatar: data.avatar },
                { new: true } // return data after updating
            );

            if (!updatedUser) {
                return socket.emit('updateProfile', {
                    success: false,
                    msg: "User not found"
                });
            }
            const token = generateToken(updatedUser)
            socket.emit('updateProfile', { success: true, user: updatedUser, token: token });
        } catch (error) {
            socket.emit('updateProfile', {
                success: false,
                msg: "Error updating profile"
            });
        }
    });
}