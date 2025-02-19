'use client'

import { addAndDeleteCategory } from '@/app/lib/features/filter/filterSlice'
import { AppDispatch } from '@/app/lib/store'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import style from './Categories.module.scss'
interface category {
	category: string
	mode: 'ADD' | 'DELETE'
}
interface genres {
	genres: string
}
interface props {
	genre: genres[]
}
const Categories = (props: props) => {
	const dispatch: AppDispatch = useDispatch()
	const [isChecked, setIsChecked] = useState<{ [key: string]: boolean }>({})
	const addCategory = (genre: string) => {
		const action: category = { mode: 'ADD', category: genre }
		dispatch(addAndDeleteCategory(action))
	}
	const deleteCategory = (genre: string) => {
		const action: category = { mode: 'DELETE', category: genre }
		dispatch(addAndDeleteCategory(action))
	}
	const handleCheckboxChange = (key: string, isChecked: boolean) => {
		setIsChecked(prev => ({
			...prev,
			[key]: isChecked,
		}))

		if (isChecked) {
			addCategory(key)
		} else {
			deleteCategory(key)
		}
	}
	const uniq = new Set()
	const category = props.genre
		.flatMap(el => {
			return el.genres.split(',')
		})
		.map(el => el.trim())
		.filter(el => {
			if (!uniq.has(el)) {
				uniq.add(el)
				return true
			} else {
				return false
			}
		})
		.filter(el => el.length > 0)
	const genres = category.map((el, index) => {
		return (
			<div key={index} className={style.category}>
				<div>
					<input
						className={style.category__checkbox}
						type='checkbox'
						checked={isChecked[el] || false}
						// onClick={
						// 	!isChecked ? () => addCategory(el) : () => deleteCategory(el)
						// }
						onChange={e => handleCheckboxChange(el, e.target.checked)}
					/>
				</div>
				<div className={style.category__genres}>{el}</div>
			</div>
		)
	})
	return <>{genres}</>
}

export default Categories
