import { createContext, useContext } from 'react'

export type AssistantState = {
  isOpen: boolean
  open: () => void
  close: () => void
  toggle: () => void
}

export const AssistantContext = createContext<AssistantState | null>(null)

/** Lets any call to action ("Habla con un experto", "Me interesa") open the panel. */
export function useAssistant(): AssistantState {
  const value = useContext(AssistantContext)
  if (!value) {
    throw new Error('useAssistant must be used inside <AssistantProvider>')
  }
  return value
}
