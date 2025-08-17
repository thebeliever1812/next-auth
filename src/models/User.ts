import { Model, model, models, Schema } from "mongoose";

interface User {
	fullName: string;
	email: string;
	password: string;
	createdAt: Date;
	updatedAt: Date;
}

const UserSchema = new Schema(
	{
		fullName: {
			type: String,
			trim: true,
			required: true,
		},
		email: {
			type: String,
			required: true,
			unique: true,
		},
		password: {
			type: String,
			required: true,
		},
	},
	{ timestamps: true }
);

const UserModel = models.User as Model<User> || model('User', UserSchema)

export default UserModel