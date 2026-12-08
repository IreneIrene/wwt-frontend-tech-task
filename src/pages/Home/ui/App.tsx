import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import '@shared/i18n/i18n'
import filtersData from '@shared/temp/filterData.json'
import { Button } from '@shared/ui/Button/Button.tsx'

import { ApplyFiltersConfirmationModal } from './ApplyFiltersConfirmationModal/ApplyFiltersConfirmationModal'
import { FiltersConfig, FiltersModal } from './FiltersModal/FiltersModal'

type Modal = 'filters' | 'confirmation'

export const App = () => {
	const { t } = useTranslation()
	const [openModals, setOpenModals] = useState<Record<Modal, boolean>>({
		filters: false,
		confirmation: false
	})
	const [selectedFilters, setSelectedFilters] = useState<
		Record<string, string[]>
	>({})
	const [appliedFilters, setAppliedFilters] = useState<
		Record<string, string[]>
	>({})

	const openModal = (modal: Modal) => {
		setOpenModals(prevState => {
			return {
				...prevState,
				[modal]: true
			}
		})
	}
	const closeModal = (modal: Modal) => {
		setOpenModals(prevState => {
			return {
				...prevState,
				[modal]: false
			}
		})
	}
	const applyFilters = () => {
		setAppliedFilters(selectedFilters)
		closeModal('filters')
		closeModal('confirmation')
	}
	const updateFilters = (
		filterId: string,
		optionId: string,
		checked: boolean
	) => {
		setSelectedFilters(prevState => {
			const currentOptions = prevState[filterId] ?? []

			return {
				...prevState,
				[filterId]: checked
					? [...currentOptions, optionId]
					: currentOptions.filter(id => id !== optionId)
			}
		})
	}

	return (
		<section className="w-full min-h-dvh flex flex-col items-center justify-center">
			<div className="mb-6">
				<Button
					type="button"
					onClick={() => openModal('filters')}
					variant="primary"
				>
					{t('filtersButton')}
				</Button>
			</div>
			<div>
				<pre data-testid="selected-filters-output">
					{JSON.stringify(appliedFilters, null, 2)}
				</pre>
			</div>
			<FiltersModal
				filters={selectedFilters}
				filtersConfig={filtersData as FiltersConfig}
				isOpen={openModals.filters}
				onApply={() => openModal('confirmation')}
				onChange={updateFilters}
				onClose={() => {
					closeModal('filters')
					setSelectedFilters(appliedFilters)
				}}
			/>
			<ApplyFiltersConfirmationModal
				isOpen={openModals.confirmation}
				onApply={applyFilters}
				onCancel={() => {
					closeModal('filters')
					closeModal('confirmation')
					setSelectedFilters(appliedFilters)
				}}
				onClose={() => {
					closeModal('confirmation')
				}}
			/>
		</section>
	)
}
