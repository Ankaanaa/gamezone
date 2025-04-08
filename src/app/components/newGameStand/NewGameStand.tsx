'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { A11y, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/swiper-bundle.css'
import './ChangeStandActive.scss'
import FullGameStand from './FullGameStand/FullGameStand'
import MobileStand from './MobileStand/MobileStand'
import styleStandGame from './NewGameStand.module.scss'
const NewGameStand = () => {
	const [StandGame, setStandGame] = useState([])
	const [BigStandGame, setBigStandGame] = useState<string | number>(1)
	const intervalRef = useRef<NodeJS.Timeout | null>(null)
	useEffect(() => {
		const baseUrl =
			process.env.NODE_ENV === 'development'
				? 'http://localhost:3000'
				: process.env.NEXT_PUBLIC_SITE_URL
		const FetchStandGame = async () => {
			try {
				const res = await fetch(`${baseUrl}/api/StandGame`)
				if (!res.ok) {
					throw new Error('failed fetch')
				}
				const data = await res.json()

				setStandGame(
					data.filter((el: any) => el.position.toLowerCase() === 'stand')
				)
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
			setBigStandGame(prev => {
				if (prev === 6) return prev - 5

				return Number(prev) + 1
			})
		}, 7000)
	}

	useEffect(() => {
		IntervalChangeGameBigStand()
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
							<div
								className={`stand__nameGame ${
									Number(BigStandGame) === game.id ? 'gradient' : ''
								}
						`}
							>
								{game.name}
							</div>
						</div>
					</article>
				)
		  })
		: null
	return (
		<>
			<section className={styleStandGame.stand}>
				<div className={styleStandGame.column}>
					<FullGameStand BigStandGame={BigStandGame} />
				</div>
				<div className={styleStandGame.smallStand}>{StandFilterAndMap}</div>
			</section>
			<Swiper
				className={styleStandGame.SwiperMobile}
				modules={[Pagination, A11y]}
				spaceBetween={10}
				pagination={{ clickable: true }}
				slidesPerGroup={1}
				slidesPerView={1}
				watchSlidesProgress={true}
			>
				{Array.isArray(StandGame)
					? StandGame.filter(
							(el: any) => el.position.toLowerCase() === 'stand'
					  ).map((item: any) => {
							return (
								<SwiperSlide key={item.id}>
									<MobileStand
										available={item.available}
										promo={item.promo}
										price={item.price}
										name={item.name}
										img={item.img}
										smallDesc={item.smallDesc}
									/>
								</SwiperSlide>
							)
					  })
					: null}
			</Swiper>
		</>
	)
}

export default NewGameStand
