interface ResponseProps {
	success: boolean;
	message: string;
	status: number
	[key: string]: any;
}

export function response({
	success,
	message,
	status,
	...props
}: ResponseProps): Response {
	return Response.json({
		success,
		message,
		...props,
	}, {status});
}
