import { useTranslation } from 'react-i18next'

import { XMarkIcon } from '@heroicons/react/24/outline'
import { Button } from '@shared/ui/Button/Button'
import { Modal } from '@shared/ui/Modal/Modal'

type ConfirmationModalProps = {
	isOpen: boolean
	onApply(): void
	onCancel(): void
	onClose(): void
}

export const ApplyFiltersConfirmationModal = ({
	isOpen,
	onApply,
	onCancel,
	onClose
}: ConfirmationModalProps) => {
	const { t } = useTranslation()

	return (
		<Modal
			aria-labelledby="apply-filters-confirmation-modal-title"
			className="w-full max-w-7xl max-h-full overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
			onClose={onClose}
			isOpen={isOpen}
		>
			<div>
				<div className="flex justify-center relative mb-30">
					<h1
						className="text-[40px] font-medium leading-none"
						id="apply-filters-confirmation-modal-title"
					>
						{t('applyFiltersConfirmationModal.heading')}
					</h1>
					<div className="absolute right-0 flex items-center h-full">
						<Button
							aria-label={t(
								'applyFiltersConfirmationModal.buttons.close.ariaLabel'
							)}
							className="w-5 h-5 p-0 border-none rounded-none"
							onClick={onClose}
							variant="secondary"
						>
							<XMarkIcon />
						</Button>
					</div>
				</div>
				<div className="flex justify-center gap-8">
					<Button
						className="border-border-secondary"
						onClick={onCancel}
						variant="secondary"
					>
						{t('applyFiltersConfirmationModal.buttons.useOld')}
					</Button>
					<Button
						onClick={onApply}
						variant="primary"
					>
						{t('applyFiltersConfirmationModal.buttons.applyNew')}
					</Button>
				</div>
			</div>
		</Modal>
	)
}
