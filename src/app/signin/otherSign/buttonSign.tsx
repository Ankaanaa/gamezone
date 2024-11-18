'use client'

import { signIn } from 'next-auth/react'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import stButSig from './buttonSign.module.scss'
Image
const ButtonSignOther = () => {
	const SearchParams = useSearchParams()
	const callbackUrl = SearchParams.get('callbackUrl') || '/Profile'
	return (
		<div
			className={stButSig.block}
			onClick={() => signIn('google', { callbackUrl })}
		>
			<Image
				className={stButSig.logo}
				src='https://i.postimg.cc/zGphschf/image8-2.jpg'
				alt='google'
				width={150}
				height={150}
			/>
		</div>
	)
}

export default ButtonSignOther
