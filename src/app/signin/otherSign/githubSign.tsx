'use client'

import { signIn } from 'next-auth/react'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import stButSig from './buttonSign.module.scss'
Image
const GithubSign = () => {
	const SearchParams = useSearchParams()
	const callbackUrl = SearchParams.get('callbackUrl') || '/Profile'
	return (
		<div
			className={stButSig.blockGit}
			onClick={() => signIn('github', { callbackUrl })}
		>
			<Image
				className={stButSig.logo}
				src='https://i.postimg.cc/0yKbqdBm/image.png'
				alt='github'
				width={150}
				height={150}
			/>
		</div>
	)
}

export default GithubSign
