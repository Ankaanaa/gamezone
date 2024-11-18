'use client'
import { addFavorites } from '@/app/lib/features/favorites/favoritesSlice'
import { AppDispatch } from '@/app/lib/store'
import { faCheck, faPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Image from 'next/image'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import styImg from './GameImg.module.scss'
interface props {
	name: string
	id: number
	price: string
	promo: string
	img: string
	description: string
}
const GameImg = (props: props) => {
	const [isWishList, setIsWishlist] = useState<{ [key: number]: boolean }>({})
	const dispatch: AppDispatch = useDispatch()
	function addWishList(e: any, isWishList: boolean): asserts isWishList {
		e.preventDefault()
		if (isWishList) return
		const { name, promo, img, price, id } = props
		const gameDispatchToWishList = { name, promo, price, img, id }
		dispatch(addFavorites(gameDispatchToWishList))
		setIsWishlist(prev => ({ ...prev, [props.id]: true }))
	}
	return (
		<>
			<div className={styImg.imgBlock}>
				<Image
					className={styImg.img}
					src={props.img}
					width={150}
					height={200}
					alt={props.description}
				/>
				<div
					onClick={e => addWishList(e, !!isWishList[props.id])}
					className={styImg.addWishlist}
				>
					{!isWishList[props.id] ? (
						<FontAwesomeIcon className={styImg.svg} icon={faPlus} />
					) : (
						<FontAwesomeIcon className={styImg.check} icon={faCheck} />
					)}
				</div>
			</div>
		</>
	)
}

export default GameImg
