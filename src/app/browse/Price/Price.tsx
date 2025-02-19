'use client'
import { addPrice } from '@/app/lib/features/filter/filterSlice'
import { AppDispatch, RootState } from '@/app/lib/store'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import style from './Price.module.scss'
interface price {
	price: number | null
	mode: 'UP' | 'DOWN'
}
const Price = () => {
	const [down, setDown] = useState('')
	const [up, setUp] = useState('')
	const dispatch: AppDispatch = useDispatch()
	const price = useSelector((state: RootState) => state.filter.price)
	return (
		<div className={style.price}>
			<div className={style.price__block}>
				<input
					onChange={e => {
						const value = e.target.value
						if (/^\d*$/.test(value)) {
							setDown(value)
						}
						const action: price = { price: Number(value), mode: 'DOWN' }
						dispatch(addPrice(action))
					}}
					value={down}
					min={0}
					className={style.price__input}
					id='down'
					type='text'
				/>
				<label className={style.price__label} htmlFor='down'>
					$
				</label>
			</div>
			<div className={style.price__w}>~</div>
			<div className={style.price__block}>
				<input
					value={up}
					min={0}
					onChange={e => {
						const value = e.target.value
						if (/^\d*$/.test(value)) {
							setUp(value)
						}
						const action: price = { price: Number(value), mode: 'UP' }
						dispatch(addPrice(action))
					}}
					className={style.price__input}
					id='up'
					type='text'
				/>
				<label className={style.price__label} htmlFor='up'>
					$
				</label>
			</div>
		</div>
	)
}

export default Price
