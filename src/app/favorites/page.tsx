'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFavorites } from '../lib/features/favorites/favoritesSlice'
import { AppDispatch, RootState } from '../lib/store'
import styleFav from './favorites.module.scss'
interface Game {
	id: number
	name: string
	img: string
	price: string | number
	promo?: string | number
	description: string
}

export default function Favorites() {
	const game = useSelector((state: RootState) => state.favorites.games)
	debugger
	const [games, setGames] = useState<Game[]>([])
	useEffect(() => {
		const Local = localStorage.getItem('games')
		const parsedGames = Local ? JSON.parse(Local) : []
		setGames(parsedGames)
	}, [])
	const dispatch: AppDispatch = useDispatch()
	const RemoveGame = (id: number) => {
		dispatch(removeFavorites(id))
		const game = games.filter((el: Game) => el.id !== id)
		setGames(game)
	}
	return (
		<div className={styleFav.games__block}>
			<div className={styleFav.Wishlist__text}>My Wishlist</div>
			{games.length ? (
				<div className={styleFav.games}>
					{games.map((el: Game) => (
						<div key={el.id} className={styleFav.game}>
							<div className={styleFav.item}>
								<Link href={`/p/${el.name}`}>
									<div className={styleFav.imgBlock}>
										<Image
											className={styleFav.img}
											src={el.img}
											width={700}
											height={400}
											alt=';'
										/>
									</div>
								</Link>
								<div className={styleFav.blockInfo}>
									<Link href={`/p/${el.name}`}>
										<div className={styleFav.name}>{el.name}</div>
									</Link>
									{el.promo ? (
										<div className={styleFav.blockPrice}>
											<div className={styleFav.promo}>{el.promo}%</div>
											<div className={styleFav.oldprice}>{el.price}$</div>
											<div className={styleFav.newPrice}>
												{Math.abs(
													Number(el.price) * (Number(el.promo) / 100) -
														Number(el.price)
												).toFixed(2)}
												$
											</div>
										</div>
									) : (
										<div className={styleFav.price}>{el.price}$</div>
									)}
									{/* <div className={styleFav.description}>{el.description}</div> */}
									<div className={styleFav.BuyOrRemove}>
										<div
											className={styleFav.remove}
											onClick={() => RemoveGame(el.id)}
										>
											Remove
										</div>
										<div className={styleFav.buy}>Buy</div>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			) : (
				<div>У вас нету ничего избранного</div>
			)}
		</div>
	)
}
