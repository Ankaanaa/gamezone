'use client'

import { useEffect, useState } from 'react'
import MacOSSystemReq from './MacOSSystemReq/MacOSSystemReq'
import './SystemRequirementGame.scss'
import WindowsSystemReq from './WindowsSystemReq/WindowsSystemReq'

const SystemRequirementGame = (props: any) => {
	const [toggleWindows, setToggleWindows] = useState(true)
	const [toggleMac, setToggleMac] = useState(false)
	const [mac, setMac] = useState<any>(null)

	const ChangeSystemClick = (System: string) => {
		if (System === 'Windows') {
			if (toggleMac) {
				setToggleMac(false)
			}
			if (toggleWindows) {
				return null
			} else {
				setToggleWindows(true)
			}
			setToggleWindows(true)
		} else if (System === 'Mac') {
			if (toggleWindows) {
				setToggleWindows(false)
			}
			if (toggleMac) {
				return null
			} else {
				setToggleMac(true)
			}
		}
	}

	useEffect(() => {
		const baseUrl =
			process.env.NODE_ENV === 'development'
				? 'http://localhost:3000' // Для разработки
				: process.env.NEXT_PUBLIC_SITE_URL
		const FetchMacData = async () => {
			const res = await fetch(`${baseUrl}/api/GameContent/${props.name}`)
			if (!res.ok) {
				console.error('Content not found', res.statusText)
				return []
			}
			const mac = await res.json()
			if (mac.SystemRequirmGame.MacOS) {
				return setMac(mac.SystemRequirmGame.MacOS)
			} else {
				return null
			}
		}
		FetchMacData()
	}, [props.name])
	return (
		<div className='System__wrapper'>
			<div
				className={`System__windows ${toggleWindows ? 'active' : ''}`}
				onClick={() => ChangeSystemClick('Windows')}
			>
				Windows
			</div>
			{mac && (
				<div
					className={`System__mac ${toggleMac ? 'active' : ''}`}
					onClick={() => ChangeSystemClick('Mac')}
				>
					MacOS
				</div>
			)}
			<div className='System__body'>
				{toggleWindows && <WindowsSystemReq name={props.name} />}
				{toggleMac && <MacOSSystemReq name={props.name} />}
			</div>
		</div>
	)
}

export default SystemRequirementGame
