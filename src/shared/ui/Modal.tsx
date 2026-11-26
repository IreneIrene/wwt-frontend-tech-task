import { ReactNode, useEffect, useId } from 'react'
import { createPortal } from 'react-dom'

import { isModalRegistered, isTopModal, registerModal } from './utils/modal'

type ModalProps = {
	'aria-labelledby'?: string
	children: ReactNode
	className?: string
	isOpen: boolean
	onClose(): void
}

export const Modal = ({
	children,
	className,
	isOpen,
	onClose,
	...otherProps
}: ModalProps) => {
	const modalId = useId()

	useEffect(() => {
		if (isOpen && !isModalRegistered(modalId)) {
			const unregister = registerModal(modalId)

			const handleKeyDown = (event: KeyboardEvent) => {
				if (event.key === 'Escape' && isTopModal(modalId)) {
					onClose()
				}
			}

			document.addEventListener('keydown', handleKeyDown)

			return () => {
				document.removeEventListener('keydown', handleKeyDown)
				unregister()
			}
		}
	}, [isOpen, modalId, onClose])

	if (!isOpen) {
		return null
	}

	return createPortal(
		<div className="fixed inset-0 z-1100 flex items-center justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm">
			<div
				role="dialog"
				aria-modal="true"
				tabIndex={-1}
				className={className}
				{...otherProps}
			>
				{children}
			</div>
		</div>,
		document.body
	)
}
