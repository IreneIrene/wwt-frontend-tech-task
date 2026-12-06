import { useTranslation } from 'react-i18next'

import { XMarkIcon } from '@heroicons/react/24/outline'
import { FilterItem } from '@shared/api/types/Filter'
import { Button } from '@shared/ui/Button/Button.tsx'
import { Modal } from '@shared/ui/Modal/Modal'

export type FiltersConfig = {
	filterItems: FilterItem[]
}

type FiltersModalProps = {
	filters: Record<string, string[]>
	filtersConfig: FiltersConfig
	isOpen: boolean
	onApply(): void
	onChange(filterId: string, optionId: string, checked: boolean): void
	onClose(): void
}

export const FiltersModal = ({
	filters,
	filtersConfig,
	isOpen,
	onApply,
	onChange,
	onClose
}: FiltersModalProps) => {
	const { t } = useTranslation()

	return (
		<Modal
			aria-labelledby="filters-modal-title"
			className="w-full max-w-7xl max-h-full overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
			isOpen={isOpen}
			onClose={onClose}
		>
			<div>
				<div className="flex justify-center relative">
					<h1
						className="text-[40px] font-medium leading-none"
						id="filters-modal-title"
					>
						{t('filtersModal.heading')}
					</h1>
					<div className="absolute right-0 flex items-center h-full">
						<Button
							aria-label={t('filtersModal.buttons.close.ariaLabel')}
							className="w-5 h-5 p-0 border-none rounded-none"
							onClick={onClose}
							variant="secondary"
						>
							<XMarkIcon />
						</Button>
					</div>
				</div>
				<hr className="my-8" />
				{filtersConfig.filterItems.map(item => {
					return (
						<div key={item.id}>
							<h2 className="text-2xl font-medium leading-none mb-6">
								{item.name}
							</h2>
							<div className="grid grid-cols-3">
								{item.options.map(option => {
									return (
										<label
											className="flex items-center gap-4 mb-4 cursor-pointer"
											key={option.id}
										>
											<input
												type="checkbox"
												checked={filters[item.id]?.includes(option.id) ?? false}
												onChange={e =>
													onChange(item.id, option.id, e.target.checked)
												}
											/>
											<span>{option.name}</span>
										</label>
									)
								})}
							</div>
							<hr className="my-8" />
						</div>
					)
				})}
				<div className="flex justify-center">
					<Button
						onClick={onApply}
						variant="primary"
					>
						{t('filtersModal.buttons.apply')}
					</Button>
				</div>
			</div>
		</Modal>
	)
}
