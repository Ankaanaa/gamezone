import CategoryStand from './components/CategoryStand/CategoryStand'
import NewGameStand from './components/newGameStand/NewGameStand'
import ScrollStand from './components/ScrollStand/ScrollStand'
import './globals.css'
import styleMain from './Main.module.scss'
export default async function Home() {
	const res = await fetch('http://localhost:3000/api/GameContent', {
		next: { revalidate: 1 },
	})
	const game = await res.json()
	const filterForCategory = game.filter((el: any) => el.stand === 'TopSeller')
	const FilterMostPlayed = game.filter((el: any) => el.stand === 'MostPlayed')
	const filterTopPlayerRated = game.filter(
		(el: any) => el.stand === 'TopPlayerRated'
	)
	const ScrollStandTwo = game.filter((el: any) => el.scrollStand === 'openNew')
	const CategoryTopSellers = 'Top Sellers'
	const CategoryMostPlayed = 'Most Played'
	const CategoryTopPlayerRated = 'Top Player Rated'
	const StandRight = 'Stand__right'
	const StandLeft = 'Stand__left'
	const StandRightTwo = 'Stand__rightTwo'
	const StandLeftTwo = 'Stand__leftTwo'
	return (
		<div className={styleMain.main}>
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
			<ScrollStand
				right={StandRightTwo}
				left={StandLeftTwo}
				game={ScrollStandTwo}
			/>
		</div>
	)
}
