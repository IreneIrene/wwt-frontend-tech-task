import { beforeEach, describe } from 'vitest'

import { isModalRegistered, isTopModal, registerModal } from './modal'

describe('registerModal -', () => {
	test('returns an unregister function', () => {
		const modalId = 'modal'

		const unregister = registerModal(modalId)

		expect(unregister).toBeInstanceOf(Function)

		unregister()
	})

	test('registers a modal in the stack', () => {
		const modalId = 'modal'

		registerModal(modalId)

		expect(isTopModal(modalId)).toBe(true)
	})

	test('removes the modal from the stack when unregistered', () => {
		const modalId1 = 'modal1'
		const modalId2 = 'modal2'

		registerModal(modalId1)
		const unregister = registerModal(modalId2)

		unregister()

		expect(isTopModal(modalId1)).toBe(true)
		expect(isTopModal(modalId2)).toBe(false)
	})
})

describe('isTopModal -', () => {
	const modalId1 = 'modalId1'
	const modalId2 = 'modalId2'

	beforeEach(() => {
		registerModal(modalId1)
		registerModal(modalId2)
	})

	test("returns false when the modal is the topmost modal'", () => {
		expect(isTopModal(modalId2)).toBe(true)
	})

	test("returns false when the modal is not the topmost modal'", () => {
		expect(isTopModal(modalId1)).toBe(false)
	})
})

describe('isModalRegistered -', () => {
	const modalId1 = 'modalId1'
	const modalId2 = 'modalId2'

	beforeEach(() => {
		registerModal(modalId1)
	})

	test("returns false when the modal is registered'", () => {
		expect(isModalRegistered(modalId1)).toBe(true)
	})

	test("returns false when the modal is not registered'", () => {
		expect(isModalRegistered(modalId2)).toBe(false)
	})
})
