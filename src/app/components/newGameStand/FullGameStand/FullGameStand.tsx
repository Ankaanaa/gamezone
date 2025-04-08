'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import styleStandGame from '../NewGameStand.module.scss'
import LoadingSkelet from '../loading'
const FullGameStand = (props: any) => {
	const [ArrayInfoForBigStand, setArrayInfoForBigStand] = useState<any>([])
	const [isLoading, setIsLoading] = useState(true)
	useEffect(() => {
		const baseUrl =
			process.env.NODE_ENV === 'development'
				? 'http://localhost:3000'
				: process.env.NEXT_PUBLIC_SITE_URL
		const FetchBigStandGame = async () => {
			try {
				const FindGame = await fetch(
					`${baseUrl}/api/StandGame/${props.BigStandGame.toString()}`
				)
				if (!FindGame.ok) {
					throw new Error('failed fetch')
				}
				const data = await FindGame.json()
				setArrayInfoForBigStand([data])

				setIsLoading(false)
			} catch (err) {
				console.log(err)
				setIsLoading(false)
			}
		}
		FetchBigStandGame()
	}, [props.BigStandGame])
	if (isLoading) {
		return <LoadingSkelet />
	}
	const ShowFullWidthAndHeathGame = Array.isArray(ArrayInfoForBigStand) ? (
		ArrayInfoForBigStand.map((el: any) => {
			return (
				<Link key={el.id} href={`/p/${el.name}`}>
					<div className={styleStandGame.BigStandWrapper}>
						<div className={styleStandGame.imageBlock}>
							<Image
								className={styleStandGame.BigStand}
								width={1000}
								height={550}
								src={el.img}
								alt={el.name}
							/>
						</div>
						<div className={styleStandGame.InfoGameBlock}>
							<p className={styleStandGame.available}>
								{el.available.toUpperCase()}
							</p>
							<p className={styleStandGame.smallDescrp}>{el.smallDesc}</p>
							<p className={styleStandGame.price}>USD {el.price}</p>
							<button className={styleStandGame.button}>Buy now</button>
						</div>
					</div>
				</Link>
			)
		})
	) : (
		<p>No games to display</p>
	) // В случае, если это не массив

	return <>{ShowFullWidthAndHeathGame}</>
}

export default FullGameStand
