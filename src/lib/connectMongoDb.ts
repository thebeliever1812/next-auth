import mongoose from "mongoose";
import { exit } from "process";

interface ConnectionObject {
	isConnected?: number;
}

const connection: ConnectionObject = {};

export async function connectMongoDb() {
	const mongoUrl =
		process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/next-auth";

	if (connection.isConnected) {
		console.log("Already Connected to Database");
		return;
	}

	try {
		const db = await mongoose.connect(mongoUrl);
		console.log("Connected to Database");
		connection.isConnected = db.connections[0].readyState;
	} catch (error) {
		console.log("Error connecting server:", error);
		exit(1);
	}
}

export default connectMongoDb;
