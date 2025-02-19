'use client'
import { RootState } from '@/app/lib/store'
import { useSelector } from 'react-redux'
import style from './ShowGame.module.scss'
const ShowGame = () => {
	const game = useSelector((state: RootState) => state.filter)
	console.log(game)
	return (
		<div className={style.game}>
			<div>3</div>
		</div>
	)
}

export default ShowGame
