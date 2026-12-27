import { transporter } from '../../lib/nodemailer'
import { isValidContact } from '../../lib/validate-contact'

export default async function handler(req, res) {
	if (req.method !== 'POST') {
		return res.status(405).json({ message: 'Method not allowed' })
	}

	const { name, email, message, website } = req.body ?? {}

	if (website) {
		return res.status(200).json({ message: 'Email sent successfully' })
	}

	if (!isValidContact({ name, email, message })) {
		return res.status(400).json({ message: 'Invalid input' })
	}

	try {
		// Notification to you
		await transporter.sendMail({
			from: { name, address: process.env.GMAIL_USER },
			replyTo: email,
			to: process.env.NOTIFY_EMAIL,
			subject: `New contact form message from ${name}`,
			text: `From: ${name} (${email})\n\n${message}`,
		})

		// Auto-reply disabled: sends to an unverified address (open relay risk).
		// Keep disabled: validation can't tell if the address belongs to the sender.
		// await transporter.sendMail({
		// 	from: `"Your Blog" <${process.env.GMAIL_USER}>`,
		// 	to: email,
		// 	subject: 'Thanks for reaching out!',
		// 	text: `Hi ${name}, thanks for your message — I'll get back to you soon.`,
		// })

		return res.status(200).json({ message: 'Email sent successfully' })
	} catch (error) {
		console.error('Nodemailer error:', error)
		return res.status(500).json({ message: 'Something went wrong' })
	}
}
