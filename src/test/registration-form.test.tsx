import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { RegistrationForm } from '@/features/participants/components/RegistrationForm'

describe('RegistrationForm', () => {
  it('exige nombre y confirmación', async () => {
    render(<QueryClientProvider client={new QueryClient()}><RegistrationForm eventId="e1" /></QueryClientProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar participación' }))
    expect(await screen.findByText(/Escribe tu nombre/)).toBeInTheDocument()
    expect(screen.getByText(/Marca la casilla/)).toBeInTheDocument()
  })
})
