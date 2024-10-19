import NewGameStand from './components/newGameStand/NewGameStand'
import './globals.css'
import styleMain from './Main.module.scss'
export default function Home() {
	return (
		<div className={styleMain.main}>
			<NewGameStand />
		</div>
	)
}
