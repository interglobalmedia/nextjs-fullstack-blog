const EMAIL = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/

const isText = (value, max) =>
	typeof value === 'string' && value.trim().length > 0 && value.length <= max

export const isValidContact = ({ name, email, message }) =>
	isText(name, 100) &&
	isText(email, 254) &&
	EMAIL.test(email) &&
	isText(message, 5000)
