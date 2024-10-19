'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import './ChangeStandActive.scss'
import FullGameStand from './FullGameStand/FullGameStand'
import styleStandGame from './NewGameStand.module.scss'
const NewGameStand = () => {
	const [StandGame, setStandGame] = useState<any>([])
	const [BigStandGame, setBigStandGame] = useState<string | number>(1)
	const [ArrayInfoForBigStand, setArrayInfoForBigStand] = useState([])
	const [isLoading, setIsLoading] = useState(true)
	const intervalRef = useRef<NodeJS.Timeout | null>(null)

	useEffect(() => {
		const FetchStandGame = async () => {
			try {
				const res = await fetch('http://localhost:3000/api/StandGame')
				if (!res.ok) {
					throw new Error('failed fetch')
				}
				const data = await res.json()
				setStandGame(data)
			} catch (err) {
				console.log(err)
			}
		}
		FetchStandGame()
	}, [])

	const enlargedVersionGame = (id: number) => {
		setBigStandGame(id.toString())
	}

	const IntervalChangeGameBigStand = () => {
		if (intervalRef.current) {
			clearInterval(intervalRef.current)
		}

		intervalRef.current = setInterval(() => {
			if (BigStandGame === 6) {
				setBigStandGame(prev => Number(prev) - 6)
			}
			setBigStandGame(prev => Number(prev) + 1)
		}, 7000)
	}
	IntervalChangeGameBigStand()
	useEffect(() => {
		return () => {
			if (intervalRef.current) {
				clearInterval(intervalRef.current)
			}
		}
	}, [])

	const StandFilterAndMap = Array.isArray(StandGame)
		? StandGame.filter(
				(item: any) => item.position.toLowerCase() === 'stand'
		  ).map((game: any) => {
				return (
					<article
						key={game.id}
						onClick={() => enlargedVersionGame(game.id)}
						className={`stand ${
							Number(BigStandGame) === game.id ? 'active' : ''
						}`}
					>
						<div className='stand__items'>
							<div className='stand__photoGame'>
								<Image
									className='stand__image'
									width={50}
									height={60}
									alt={game.name}
									src={game.img}
								/>
							</div>
							<div className='stand__nameGame'>{game.name}</div>
						</div>
					</article>
				)
		  })
		: null
	return (
		<section className={styleStandGame.stand}>
			<div className={styleStandGame.column}>
				<FullGameStand BigStandGame={BigStandGame} />
			</div>
			<div className={styleStandGame.smallStand}>{StandFilterAndMap}</div>
		</section>
	)
}

export default NewGameStand
