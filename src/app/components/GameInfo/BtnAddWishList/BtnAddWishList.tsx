'use client'

import { addFavorites } from '@/app/lib/features/favorites/favoritesSlice'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import style from './btnWish.module.scss'
interface props {
	img: string
	name: string
	price: string
	promo: string
	id: number
}
const BtnAddWishList = (props: props) => {
	const [isAdded, setIsAdded] = useState(false)
	const dispatch = useDispatch()
	const AddWishList = () => {
		dispatch(addFavorites(props))
		setIsAdded(true)
		setTimeout(() => {
			setIsAdded(false)
		}, 3000)
	}
	return (
		<button onClick={() => AddWishList()} className={style.btn}>
			{isAdded ? <FontAwesomeIcon icon={faCheck} /> : 'Add to Wishlist'}
		</button>
	)
}

export default BtnAddWishList
