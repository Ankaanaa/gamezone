'use client'

import { ReactNode } from 'react'
import { Provider } from 'react-redux'
import { makeStore } from './lib/store'

interface StoreProviderProps {
	children: ReactNode
}

export default function StoreProvider({ children }: StoreProviderProps) {
	const store = makeStore()
	return <Provider store={store}>{children}</Provider>
}
