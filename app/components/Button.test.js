import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Button from './Button'

const setup = () => {
  const user = userEvent.setup({
    advanceTimers: jest.advanceTimersByTime
  })
  render(<Button />)
  return {
    user,
    btn: screen.getByRole('button'),
    box: screen.getByTestId('box')
  }
}



test('shows "Thinking..." immediately after click', async () => {
  const { btn } = setup()

  await userEvent.click(btn)

  expect(btn).toHaveTextContent('Thinking...')
})


describe('with fake timers', () => {
    beforeEach(() => jest.useFakeTimers())
    afterEach(() => jest.useRealTimers())



    test('changes text when clicked', async () => {
        const { user, btn } = setup()
    
        await user.click(btn)

        expect(btn).toHaveTextContent('Thinking...')

        act(() => {
            jest.advanceTimersByTime(2000)
        })

        expect(btn).toHaveTextContent('Clicked!')
    })

    test('box changes colors on button click', async () => {
        const { user, box, btn } = setup()

        expect (box).toHaveStyle({ background: 'red' })

        await user.click(btn)

        expect(box).toHaveStyle({ background: 'yellow' })

        act(() => {
            jest.advanceTimersByTime(2000)
        })

        expect(box).toHaveStyle({ background: 'green' })
    })

})

