import Image from 'next/image'
import Pegi18 from '../Pegi/Pegi'
import Pegi16 from '../Pegi16/Pegi'
import BtnAddWishList from './BtnAddWishList/BtnAddWishList'
import GameDetails from './GameDetails/GameDetails'
import styleGameInfo from './GameInfo.module.scss'
import PayBtn from './PayBtn/PayBtn'
const GameInfo = async (props: any) => {
	const baseUrl =
		process.env.NODE_ENV === 'development'
			? 'http://localhost:3000'
			: process.env.NEXT_PUBLIC_SITE_URL
	const res = await fetch(`${baseUrl}/api/GameContent/${props.name}`)
	const game = await res.json()
	const { id, img, price, name, promo } = props
	const gameAction = { id, img, price, name, promo }
	return (
		<div className={styleGameInfo.GameInfo}>
			<div className={styleGameInfo.Game__BlockPhoto}>
				<Image
					className={styleGameInfo.Game__Photo}
					src={game.img}
					width={300}
					height={300}
					alt={game.description}
				/>
				<div className={styleGameInfo.Game__Descrp}>{game.smallDesc}</div>
				{Number(game.rating) === 18 && <Pegi18 />}
				{Number(game.rating) === 16 && <Pegi16 />}
				{/* <div className={styleGameInfo.Game__price}>USD {game.price}</div> */}
				{props.promo ? (
					<div className={styleGameInfo.PromoBlock}>
						<div className={styleGameInfo.oldPrice}>{game.price}$</div>
						<div className={styleGameInfo.newPrice}>
							{Math.abs(
								Number(
									((game.price * props.promo) / 100 - game.price).toFixed(2)
								)
							)}
							$
						</div>
					</div>
				) : (
					<div className={styleGameInfo.Game__price}>USD {game.price}</div>
				)}
				<PayBtn />
				<BtnAddWishList {...gameAction} />
				<GameDetails
					developer={game.developer}
					releaseDate={game.releaseDate}
					publisher={game.publisher}
					windows={game.windows}
					mac={game.mac}
				/>
			</div>
		</div>
	)
}

export default GameInfo
