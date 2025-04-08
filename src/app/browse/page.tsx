import SearchGame from '../components/SearchGame/SearchGame'
import Filter from './Filter/Filter'
import ShowGame from './Showgame/ShowGame'
import style from './browse.module.scss'
export default async function Browse() {
	return (
		<div className={style.browse}>
			<SearchGame />
			<div className={style.browse__content}>
				<div className={style.browse__column__1}>
					<Filter />
				</div>
				<div className={style.browse__column__2}>
					<ShowGame />
				</div>
			</div>
		</div>
	)
}
