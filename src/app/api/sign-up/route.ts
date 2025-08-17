import connectMongoDb from "@/lib/connectMongoDb";
import UserModel from "@/models/User";
import { response } from "@/response";
import bcrypt from "bcrypt";

export async function POST(request: Request) {
	const { fullName, email, password } = await request.json();

	if (!fullName || !email || !password) {
		return response({
			success: false,
			message: "All fields are required",
			status: 400,
		});
	}

	try {
		await connectMongoDb();

		const existingUser = await UserModel.findOne({ email });

		if (existingUser) {
			return response({
				success: false,
				message: "User Already exist with this email",
				status: 409,
			});
		}

		const hasedPassword = await bcrypt.hash(password, 10);

		const newUser = await UserModel.create({
			fullName,
			email,
			password: hasedPassword,
		});

		if (!newUser) {
			return response({
				success: false,
				message: "Failed to create a user",
				status: 500,
			});
		}

		return response({
			success: true,
			message: "User created",
			status: 201,
		});
	} catch (error) {
		console.log(error);
		return response({
			success: false,
			message: "Server error: Failed to create user",
			status: 500,
		});
	}
}
