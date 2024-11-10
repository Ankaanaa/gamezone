import Image from 'next/image'
import Link from 'next/link'
import styleCat from './CategoryStand.module.scss'

const CategoryStand = (props: any) => {
	const MakeContentForGame = props.game.map((el: any) => {
		return (
			<Link className={styleCat.hover} key={el.id} href={`/p/${el.name}`}>
				<article className={styleCat.game}>
					<div className={styleCat.imgBlock}>
						<Image
							className={styleCat.img}
							src={el.img}
							width={150}
							height={200}
							alt={el.description}
						/>
					</div>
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
