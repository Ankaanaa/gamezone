import SearchAndResult from './Search/Search'
import style from './SearchGame.module.scss'

interface Games {
	name: string
	img: string
}
const SearchGame = async () => {
	const test = await fetch('http://localhost:3000/api/search')
	if (!test.ok) {
		console.error('Error with call Api', test.statusText)
		return []
	}
	const imgAndName: Games[] = await test.json()
	const gamesContent = imgAndName.map(el => {
		return {
			name: el.name,
			img: el.img,
		}
	})

	return (
		<div className={style.search__container}>
			<SearchAndResult games={gamesContent} />
		</div>
	)
}

export default SearchGame
