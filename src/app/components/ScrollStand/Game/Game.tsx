'use client'

import { addFavorites } from '@/app/lib/features/favorites/favoritesSlice'
import { AppDispatch } from '@/app/lib/store'
import { faCheck, faPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import './AddWishlist.scss'
import styleGame from './Game.module.scss'
const Game = (props: any) => {
	const [isWishList, setIsWishlist] = useState(false)
	const dispatch: AppDispatch = useDispatch()
	function addWishList(e: any, isWishList: boolean): asserts isWishList {
		e.preventDefault()
		if (isWishList) return
		dispatch(addFavorites(props))
		setIsWishlist(true)
	}

	return (
		<>
			<div className={styleGame.wrapper}>
				<Link href={`/p/${props.name}`}>
					<div
						onClick={e => addWishList(e, isWishList)}
						className={styleGame.addWishlist}
					>
						{!isWishList ? (
							<FontAwesomeIcon className={styleGame.svg} icon={faPlus} />
						) : (
							<FontAwesomeIcon className={styleGame.check} icon={faCheck} />
						)}
					</div>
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
			</div>
		</>
	)
}
export default Game
