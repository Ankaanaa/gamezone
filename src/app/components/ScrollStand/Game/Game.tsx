'use client'

import { addFavorites } from '@/app/lib/features/favorites/favoritesSlice'
import { AppDispatch } from '@/app/lib/store'
import Image from 'next/image'
import Link from 'next/link'
import { useDispatch } from 'react-redux'
import styleGame from './Game.module.scss'

const Game = (props: any) => {
	const dispatch: AppDispatch = useDispatch()
	console.log(props)
	return (
		<>
			<div onClick={() => dispatch(addFavorites(props))}>favorite</div>
			<Link href={`/p/${props.name}`}>
				<article className={styleGame.game__body}>
					{/* <div className={styleGame.game__column}> */}
					<div className={styleGame.game__imgblock}>
						<Image
							className={styleGame.game__img}
							src={props.img}
							alt='rdr'
							width={380}
							height={500}
						/>
					</div>
					<div className={styleGame.game__name}>{props.name}</div>
					<div className={styleGame.game__price}>{props.price}$</div>
					{/* </div> */}
				</article>
			</Link>
		</>
	)
}
export default Game
