import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import Modal from '../components/ui/Modal.jsx'
import QuoteForm from '../components/ui/QuoteForm.jsx'

const QuoteContext = createContext({ open: () => {}, close: () => {} })

export function QuoteProvider({ children }) {
  const [state, setState] = useState({ open: false, service: '' })
  const open = useCallback((service = '') => setState({ open: true, service: typeof service === 'string' ? service : '' }), [])
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), [])
  const value = useMemo(() => ({ open, close }), [open, close])

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <Modal open={state.open} onClose={close} title="Get a free estimate">
        <p className="-mt-4 mb-8 text-stone">Tell us a little about the project. We'll call back with a ballpark and next steps.</p>
        <QuoteForm key={state.service} defaultService={state.service} />
      </Modal>
    </QuoteContext.Provider>
  )
}

export const useQuote = () => useContext(QuoteContext)
