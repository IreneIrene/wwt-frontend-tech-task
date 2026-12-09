import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'

import { App } from './App'

describe('App -', () => {
	test('renders the Filters button', () => {
		render(<App />)

		expect(screen.getByRole('button', { name: 'Filters' })).toBeVisible()
	})

	test('opens the Filters modal when the Filters button is clicked', async () => {
		const user = userEvent.setup()
		render(<App />)

		await user.click(screen.getByRole('button', { name: 'Filters' }))

		expect(
			screen.getByRole('dialog', {
				name: 'Filters'
			})
		).toBeVisible()
	})

	test('displays selected filters', async () => {
		const user = userEvent.setup()
		render(<App />)

		await user.click(screen.getByRole('button', { name: 'Filters' }))

		expect(
			screen.getByRole('dialog', {
				name: 'Filters'
			})
		).toBeVisible()

		await user.click(screen.getByRole('checkbox', { name: 'Spa' }))

		await user.click(
			screen.getByRole('button', {
				name: 'Apply filters'
			})
		)

		expect(
			screen.getByRole('dialog', {
				name: 'Do you want to apply new filters?'
			})
		).toBeVisible()

		await user.click(
			screen.getByRole('button', {
				name: 'Apply new filters'
			})
		)

		const output = screen.getByTestId('selected-filters-output')

		expect(output).toHaveTextContent('"HEALTH_ENTERTAINMENT_SPORTS"')
		expect(output).toHaveTextContent('"spa"')
	})
})
