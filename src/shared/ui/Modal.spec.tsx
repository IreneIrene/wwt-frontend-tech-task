import { Modal } from '@shared/ui/Modal'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, test, vi } from 'vitest'

const renderComponent = (props?: {
	isOpen?: boolean
	onClose?: () => void
}) => {
	return render(
		<Modal
			isOpen={props?.isOpen ?? true}
			onClose={props?.onClose ?? vi.fn()}
		>
			<div data-testid="modal-content" />
		</Modal>
	)
}

describe('Modal -', () => {
	test('renders its children', () => {
		renderComponent()

		expect(screen.getByRole('dialog')).toBeVisible()
		expect(screen.getByTestId('modal-content')).toBeVisible()
	})

	test('closes when Escape is pressed', async () => {
		const user = userEvent.setup()
		const onCloseMock = vi.fn()

		renderComponent({ isOpen: true, onClose: onCloseMock })

		await user.keyboard('{Escape}')

		expect(onCloseMock).toHaveBeenCalledTimes(1)
	})

	test('does not render when isOpen is false', () => {
		renderComponent({ isOpen: false })

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
	})
})
