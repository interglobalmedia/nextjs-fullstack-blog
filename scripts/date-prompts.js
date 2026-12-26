const currentDateTime = () => {
	const now = new Date()
	const pad = (value) => String(value).padStart(2, '0')
	return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`
}

const isValidDate = (answer) =>
	Number.isNaN(new Date(answer).getTime()) ? 'Use YYYY-MM-DD HH:MM' : true

module.exports = { currentDateTime, isValidDate }
