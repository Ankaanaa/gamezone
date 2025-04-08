import CategoryStand from './components/CategoryStand/CategoryStand'
import MobileCategoryStand from './components/MobileCategoryStand/MobileCategoryStand'
import NewGameStand from './components/newGameStand/NewGameStand'
import ScrollStand from './components/ScrollStand/ScrollStand'
import SearchGame from './components/SearchGame/SearchGame'
import SocialMedia from './components/SocialMedia/SocialMedia'
import './globals.css'
import styleMain from './Main.module.scss'
const CategoryTopSellers = 'Top Sellers'
const CategoryMostPlayed = 'Most Played'
const CategoryTopPlayerRated = 'Top Player Rated'
const StandRight = 'Stand__right'
const StandLeft = 'Stand__left'
const StandRightTwo = 'Stand__rightTwo'
const StandLeftTwo = 'Stand__leftTwo'
const telegram = {
	title: 'And of course',
	text: 'Look for it from our partners and in the official',
	img: 'https://i.postimg.cc/L63xpDdV/tg.png',
	span: 'telegram channel',
	spanTwo: 'promo codes',
}
const youtube = {
	title: 'Youtube channel',
	text: 'We tell you about the most upcoming new',
	img: 'https://i.postimg.cc/t4twB6Ns/yt.png',
	span: 'GAMEZONE Production',
	spanTwo: 'games',
}
export default async function Home() {
	const res = await fetch('http://localhost:3000/api/GameContent')
	const game = await res.json()
	const filterForCategory = game.filter((el: any) => el.stand === 'TopSeller')
	const FilterMostPlayed = game.filter((el: any) => el.stand === 'MostPlayed')
	const filterTopPlayerRated = game.filter(
		(el: any) => el.stand === 'TopPlayerRated'
	)
	const ScrollStandTwo = game.filter((el: any) => el.scrollStand === 'openNew')
	// const CategoryTopSellers = 'Top Sellers'
	// const CategoryMostPlayed = 'Most Played'
	// const CategoryTopPlayerRated = 'Top Player Rated'
	// const StandRight = 'Stand__right'
	// const StandLeft = 'Stand__left'
	// const StandRightTwo = 'Stand__rightTwo'
	// const StandLeftTwo = 'Stand__leftTwo'
	// const telegram = {
	// 	title: 'And of course',
	// 	text: 'Look for it from our partners and in the official',
	// 	img: 'https://i.postimg.cc/L63xpDdV/tg.png',
	// 	span: 'telegram channel',
	// 	spanTwo: 'promo codes',
	// }
	// const youtube = {
	// 	title: 'Youtube channel',
	// 	text: 'We tell you about the most upcoming new',
	// 	img: 'https://i.postimg.cc/t4twB6Ns/yt.png',
	// 	span: 'GAMEZONE Production',
	// 	spanTwo: 'games',
	// }
	return (
		<div className={styleMain.main}>
			<SearchGame />
			<NewGameStand />
			<ScrollStand
				right={StandRight}
				left={StandLeft}
				game={game.slice(6, 16)}
			/>
			<div className={styleMain.category}>
				<CategoryStand category={CategoryTopSellers} game={filterForCategory} />
				<CategoryStand category={CategoryMostPlayed} game={FilterMostPlayed} />
				<CategoryStand
					category={CategoryTopPlayerRated}
					game={filterTopPlayerRated}
				/>
			</div>
			<MobileCategoryStand
				FilterMostPlayed={FilterMostPlayed}
				filterForCategory={filterForCategory}
				filterTopPlayerRated={filterTopPlayerRated}
			/>
			<ScrollStand
				right={StandRightTwo}
				left={StandLeftTwo}
				game={ScrollStandTwo}
			/>
			<div className={styleMain.Social}>
				<SocialMedia social={telegram} />
				<SocialMedia social={youtube} />
			</div>
		</div>
	)
}
