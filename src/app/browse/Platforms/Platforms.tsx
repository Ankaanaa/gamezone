'use client'

import {
	addPlatforms,
	deletePlatforms,
} from '@/app/lib/features/filter/filterSlice'
import { AppDispatch } from '@/app/lib/store'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import style from './Platforms.module.scss'
interface AddSystem {
	add: boolean
	OP: 'MAC' | 'WINDOWS'
}
interface DeleteSystem {
	delete: boolean
	OP: 'MAC' | 'WINDOWS'
}

const Platforms = () => {
	const [isChecked, setIsChecked] = useState(false)
	const [isCheckedTwo, setIsCheckedTwo] = useState(false)
	const dispatch: AppDispatch = useDispatch()
	const handleCheckedAndDispatch = (OC: string, active: boolean) => {
		if (OC === 'WINDOWS') {
			setIsChecked(active)
		} else if (OC === 'MAC') {
			setIsCheckedTwo(active)
		}
		if (active) {
			if (OC === 'WINDOWS' || OC === 'MAC') {
				const actionAdd: AddSystem = { add: active, OP: OC }
				dispatch(addPlatforms(actionAdd))
			}
		} else {
			if (OC === 'WINDOWS' || OC === 'MAC') {
				const actionDelete: DeleteSystem = { delete: active, OP: OC }
				dispatch(deletePlatforms(actionDelete))
			}
		}
	}
	return (
		<>
			<div className={style.category}>
				<div>
					<input
						className={style.category__checkbox}
						type='checkbox'
						checked={isChecked}
						onChange={e =>
							handleCheckedAndDispatch('WINDOWS', e.target.checked)
						}
					/>
				</div>
				<div className={style.category__genres}>Windows</div>
			</div>
			<div className={style.category}>
				<div>
					<input
						className={style.category__checkbox}
						type='checkbox'
						checked={isCheckedTwo}
						onChange={e => handleCheckedAndDispatch('MAC', e.target.checked)}
					/>
				</div>
				<div className={style.category__genres}>Mac</div>
			</div>
		</>
	)
}

export default Platforms
