import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Button from './Button'


test('shows thinking state', async () => {
  render(<Button />)
  const btn = screen.getByRole('button')

  await userEvent.click(btn)

  expect(btn).toHaveTextContent('Thinking...')
})


describe('with fake timers', () => {
    beforeEach(() => jest.useFakeTimers())
    afterEach(() => jest.useRealTimers())



    test('changes text when clicked', async () => {
        const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime.bind(jest) })
        render(<Button />)

        const btn = screen.getByRole('button')
    
        await user.click(btn)

        expect(btn).toHaveTextContent('Thinking...')

        act(() => {
            jest.advanceTimersByTime(2000)
        })

        expect(btn).toHaveTextContent('Clicked!')
    })

})