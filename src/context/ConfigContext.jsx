import { createContext, useContext, useMemo, useReducer } from 'react'
import { defaultNotebookConfig } from '../data/templates'

const ConfigContext = createContext(null)

const initialState = () => ({
  step: 1,
  ...structuredClone(defaultNotebookConfig),
})

function configReducer(state, action) {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, step: action.step }
    case 'NEXT':
      return { ...state, step: Math.min(6, state.step + 1) }
    case 'PREV':
      return { ...state, step: Math.max(1, state.step - 1) }
    case 'PATCH':
      return { ...state, ...action.payload }
    case 'LOAD_TEMPLATE': {
      const { template } = action
      return {
        ...state,
        startMode: 'template',
        templateId: template.id,
        ...structuredClone(template.config),
      }
    }
    case 'SET_SCRATCH':
      return {
        ...initialState(),
        step: 2,
        startMode: 'scratch',
        templateId: null,
      }
    case 'RESET_BUILD':
      return initialState()
    default:
      return state
  }
}

export function ConfigProvider({ children }) {
  const [state, dispatch] = useReducer(configReducer, undefined, initialState)

  const value = useMemo(() => ({ state, dispatch }), [state])

  return <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components -- hook paired with provider
export function useConfig() {
  const ctx = useContext(ConfigContext)
  if (!ctx) throw new Error('useConfig must be used within ConfigProvider')
  return ctx
}
