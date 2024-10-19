import styleStandGame from './NewGameStand.module.scss'

const LoadingSkelet = () => {
	return (
		<section className={styleStandGame.standTwo}>
			<div className={styleStandGame.column}></div>
			<div className={styleStandGame.smallStand}>
				<article className={styleStandGame.game}>
					<div className={styleStandGame.items}>
						<div className={styleStandGame.PhotoGameLoad}></div>
						<div className={styleStandGame.NameGame}></div>
					</div>
				</article>
			</div>
		</section>
	)
}

export default LoadingSkelet
