import { describe, expect, it } from 'vitest'
import { isValidContact } from '../lib/validate-contact'

const valid = {
	name: 'Maria',
	email: 'maria@example.com',
	message: 'Hello',
}

describe('isValidContact', () => {
	it('accepts a valid message', () => {
		expect(isValidContact(valid)).toBe(true)
	})
	it('rejects a missing name', () => {
		expect(isValidContact({ ...valid, name: undefined })).toBe(false)
	})
	it('rejects a name that is only spaces', () => {
		expect(isValidContact({ ...valid, name: '   ' })).toBe(false)
	})
	it('rejects a name that is too long', () => {
		expect(isValidContact({ ...valid, name: 'a'.repeat(101) })).toBe(false)
	})
	it('rejects an email without an @', () => {
		expect(isValidContact({ ...valid, email: 'mariaexample.com' })).toBe(
			false,
		)
	})
	it('rejects a message that is too long', () => {
		expect(isValidContact({ ...valid, message: 'a'.repeat(5001) })).toBe(
			false,
		)
	})
	it('rejects a name that is an empty object', () => {
		expect(isValidContact({ ...valid, name: {} })).toBe(false)
	})
})
