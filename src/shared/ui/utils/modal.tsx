const modalsStack: string[] = []

export const registerModal = (modalId: string) => {
	modalsStack.push(modalId)

	return () => {
		const index = modalsStack.indexOf(modalId)

		if (index !== -1) {
			modalsStack.splice(index, 1)
		}
	}
}

export const isTopModal = (modalId: string) => {
	return modalId === modalsStack.at(-1)
}

export const isModalRegistered = (modalId: string) => {
	return modalsStack.indexOf(modalId) !== -1
}
