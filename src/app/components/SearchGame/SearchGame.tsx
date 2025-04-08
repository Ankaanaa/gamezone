import SearchAndResult from './Search/Search'
import style from './SearchGame.module.scss'

interface Games {
	name: string
	img: string
}
const SearchGame = async () => {
	const baseUrl =
		process.env.NODE_ENV === 'development'
			? 'http://localhost:3000'
			: process.env.NEXT_PUBLIC_SITE_URL
	const test = await fetch(`${baseUrl}/api/search`)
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
