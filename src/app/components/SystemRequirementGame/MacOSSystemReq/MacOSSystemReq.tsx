'use client'

import { useEffect, useState } from 'react'
import '../SystemRequirementGame.scss'
import InfoSystem from '../WindowsSystemReq/InfoSystem/InfoSystem'

const MacOSSystemReq = (props: any) => {
	const [macOSSystem, setMacOSSystem] = useState<any>({})
	useEffect(() => {
		const baseUrl =
			process.env.NODE_ENV === 'development'
				? 'http://localhost:3000'
				: process.env.NEXT_PUBLIC_SITE_URL
		const FetchMacSystem = async () => {
			const res = await fetch(`${baseUrl}/api/GameContent/${props.name}`)
			if (!res.ok) {
				console.error('Content not found', res.statusText)
				return []
			}
			const mac = await res.json()
			setMacOSSystem(mac.SystemRequirmGame.MacOS)
		}
		FetchMacSystem()
	}, [props.name])
	const Minimum = 'Minimum'
	const Recom = 'Recommended'
	return (
		<>
			<InfoSystem
				Requirement={Minimum}
				CPU={macOSSystem.minCPU}
				GPU={macOSSystem.minGPU}
				OC={macOSSystem.minOC}
				Storage={macOSSystem.Storage}
				DirectX={macOSSystem.minDirectX}
				Memory={macOSSystem.minMemory}
			/>
			<InfoSystem
				mac={macOSSystem.minGPU}
				Requirement={Recom}
				OC={macOSSystem.reOC}
				CPU={macOSSystem.reCPU}
				GPU={macOSSystem.reGPU}
				Storage={macOSSystem.Storage}
				DirectX={macOSSystem.reDirectX}
				Memory={macOSSystem.reMemory}
			/>
		</>
	)
}

export default MacOSSystemReq
