import DescriptionGameBlock from '@/app/components/DescriptionGameBlock/DescriptionGameBlock'
import GameContent from '@/app/components/GameContent/GameContent'
import GameInfo from '@/app/components/GameInfo/GameInfo'
import Star from '@/app/components/Star/Star'
import SystemRequirementGame from '@/app/components/SystemRequirementGame/SystemRequirementGame'
import ModalPay from '../ModalPay/ModalPay'
import styleGame from './Game.module.scss'
export async function generateStaticParams() {
	const baseUrl =
		process.env.NODE_ENV === 'development'
			? 'http://localhost:3000'
			: process.env.NEXT_PUBLIC_SITE_URL
	const res = await fetch(`${baseUrl}/api/GameContent`)

	if (!res.ok) {
		console.error('Error with call Api', res.statusText)
		return []
	}

	const content = await res.json()

	return content.map((item: { name: string }) => ({
		game: item.name,
	}))
}
export async function generateMetadata({
	params,
}: {
	params: { game: string }
}) {
	const baseUrl =
		process.env.NODE_ENV === 'development'
			? 'http://localhost:3000'
			: process.env.NEXT_PUBLIC_SITE_URL
	const res = await fetch(`${baseUrl}/${params.game}`)
	if (!res.ok) {
		console.error('Error with call Api', res.statusText)
		return []
	}

	const game = await res.json()

	return {
		title: game.name,
		description: game.description,
	}
}

export default async function Game({ params }: { params: { game: string } }) {
	const baseUrl =
		process.env.NODE_ENV === 'development'
			? 'http://localhost:3000'
			: process.env.NEXT_PUBLIC_SITE_URL
	const res = await fetch(`${baseUrl}/api/GameContent/${params.game}`)
	if (!res.ok) {
		console.error('Error with call Api', res.statusText)
		return []
	}
	const game = await res.json()
	// console.log(game.SystemRequirmGame.Windows)
	const gallery = game.gallery.split(' ')
	return (
		<div className={styleGame.Game__wrapper}>
			<ModalPay
				img={game.img}
				price={game.price}
				promo={game.promo}
				name={game.name}
			/>
			<div className={styleGame.Game}>
				<h6 className={styleGame.Game__name}>{game.name}</h6>
				<div className={styleGame.Game__Gra}>
					{Number(game.grade) > 4.3 && (
						<>
							<Star />
							<p className={styleGame.Game__grade}>{game.grade}</p>
						</>
					)}
				</div>
				<div className={styleGame.Game__body}>
					<div className={styleGame.Game__content}>
						<GameContent gallery={gallery} />
						<DescriptionGameBlock name={game.name} />
						<div className={styleGame.System}>
							<h1 className={styleGame.Systemh1}>
								{game.name} System Requirements
							</h1>
							<SystemRequirementGame name={game.name} />
						</div>
					</div>
					<div className={styleGame.Game__info}>
						<GameInfo
							id={game.id}
							img={game.img}
							price={game.price}
							promo={game.promo}
							name={game.name}
						/>
					</div>
				</div>
				M
			</div>
		</div>
	)
}
