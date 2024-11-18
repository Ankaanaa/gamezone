import Link from 'next/link'
import styleCat from './CategoryStand.module.scss'
import GameImg from './GameImg/GameImg'

const CategoryStand = (props: any) => {
	const MakeContentForGame = props.game.map((el: any) => {
		return (
			<div key={el.id} className={styleCat.wrapper}>
				<Link className={styleCat.hover} href={`/p/${el.name}`}>
					<article className={styleCat.game}>
						<GameImg
							img={el.img}
							promo={el.promo}
							price={el.price}
							id={el.id}
							name={el.name}
							description={el.description}
						/>
						<div>
							<div className={styleCat.nameGame}>{el.name}</div>
							{el.promo ? (
								<div className={styleCat.promoPrice}>
									<div className={styleCat.promo}>-{el.promo} %</div>
									<div className={styleCat.oldprice}>{el.price}$</div>
									<div className={styleCat.promoPriceForGame}>
										{Math.abs(
											Number((el.price * el.promo) / 100 - el.price)
										).toFixed(2)}
										$
									</div>
								</div>
							) : (
								<div className={styleCat.price}>{el.price}$</div>
							)}
						</div>
					</article>
				</Link>
			</div>
		)
	})
	return (
		<section key={props.game.id} className={styleCat.section}>
			<h2 className={styleCat.title}>{props.category}</h2>
			{MakeContentForGame}
		</section>
	)
}

export default CategoryStand
