'use client'

import { useEffect, useState } from 'react'
import '../SystemRequirementGame.scss'
import InfoSystem from './InfoSystem/InfoSystem'

const WindowsSystemReq = (props: any) => {
	const [windows, setWindows] = useState<any>({})
	useEffect(() => {
		const baseUrl =
			process.env.NODE_ENV === 'development'
				? 'http://localhost:3000' // Для разработки
				: process.env.NEXT_PUBLIC_SITE_URL
		const FetchDate = async () => {
			const res = await fetch(`${baseUrl}/api/GameContent/${props.name}`)
			if (!res.ok) {
				console.error('Error with call Api', res.statusText)
				return []
			}
			const TechInfo = await res.json()
			setWindows(TechInfo.SystemRequirmGame.Windows)
		}
		FetchDate()
	}, [props.name])
	const Minimum = 'Minimum'
	const Recom = 'Recommended'

	return (
		<>
			<InfoSystem
				Requirement={Minimum}
				OC={windows.minOC}
				CPU={windows.minCPU}
				GPU={windows.minGPU}
				Storage={windows.Storage}
				DirectX={windows.minDirectX}
				Memory={windows.minMemory}
			/>
			<InfoSystem
				OC={windows.reOC}
				Requirement={Recom}
				CPU={windows.reCPU}
				GPU={windows.reGPU}
				Storage={windows.Storage}
				DirectX={windows.reDirectX}
				Memory={windows.reMemory}
			/>
		</>
	)
}

export default WindowsSystemReq
