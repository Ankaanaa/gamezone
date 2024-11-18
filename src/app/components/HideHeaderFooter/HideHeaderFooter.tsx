'use client'

import { usePathname } from 'next/navigation'
import { ReactNode } from 'react'
import Footer from '../Footer/Footer'
import Header from '../Header'

export default function HideHeaderFooter({
	children,
}: {
	children: ReactNode
}) {
	const pathname = usePathname()

	const hideHeaderFooter = pathname === '/signin'

	return (
		<>
			{!hideHeaderFooter && <Header />}
			{children}
			{!hideHeaderFooter && <Footer />}
		</>
	)
}
