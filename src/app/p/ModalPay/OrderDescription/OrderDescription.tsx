import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Image from 'next/image'
import style from './OrderDescription.module.scss'
interface OrderDescriptionInter {
	img: string
	name: string
	price: string | number
	promo?: string | number
}

const OrderDescription = (props: any) => {
	return (
		<div className={style.OrderDescription}>
			<div className={style.OrderDescription__titleBlock}>
				<div className={style.OrderD__title}>Order Description</div>
				<FontAwesomeIcon className={style.closeModal} icon={faXmark} />
			</div>
			<div className={style.OrderD__body}>
				<div className={style.OrderD__imgBlock}>
					<Image
						className={style.OrderD__image}
						src={props.img}
						alt='game'
						width={330}
						height={310}
					/>
				</div>
				<div className={style.OrderD__descrip}>
					<div className={style.OrderD__name}>{props.name}</div>
					{props.promo ? (
						<div className={style.OrderD__promoBlock}>
							<div className={style.promo}>-{props.promo}%</div>
							<div className={style.OrderD__priceOld}>{props.price}$</div>
							<div className={style.OrderD__newPrice}>
								{Math.abs(
									Number((props.price * props.promo) / 100 - props.price)
								).toFixed(2)}
								$
							</div>
						</div>
					) : (
						<div className={style.OrderD__noPromoPrice}>{props.price}$</div>
					)}
				</div>
			</div>
			<div className={style.OrderD__PriceBlock}>
				<div className={style.OrderD__buyPrice}>
					<div className={style.OrderD__priceText}>Price</div>
					<div className={style.OrderD__priceText}>{props.price}$</div>
				</div>
				{props.promo ? (
					<div className={style.OrderD__buyPriceEnd}>
						<div className={style.OrderD__priceText}>Discount on sale</div>
						<div className={style.OrderD__priceText}>
							-{Math.abs(Number((props.promo * props.price) / 100)).toFixed(2)}$
						</div>
					</div>
				) : null}
			</div>
			<div className={style.OrderD__buyPriceTotal_container}>
				<div className={style.OrderD__buyPriceTotal}>
					<div className={style.OrderD__totalPrice}>Total</div>
					{props.promo ? (
						<div className={style.OrderD__totalPrice}>
							{Math.abs(
								Number((props.promo * props.price) / 100 - props.price)
							).toFixed(2)}
							$
						</div>
					) : (
						<div className={style.OrderD__totalPrice}>{props.price}</div>
					)}
				</div>
			</div>
			<div className={style.Agreement}>
				<div>
					<input className={style.checkbox} type='checkbox' />
				</div>
				<div className={style.agreement__text}>
					Click here to agree to provide your email address will use your email
					address for advertising and other purposes in accordance with its
					privacy policy, so we recommend that you read it.
				</div>
			</div>
			<div className={style.shadowLine}></div>
			<div className={style.order}>
				<div className={style.buy}>
					By clicking "Place an order" below, I confirm that I am 18 years of
					age or older, that I am an authorized user of this payment method and
					that I accept the terms of the License Agreement.
				</div>
				<button className={style.buy__btn}>PLACE AN ORDER</button>
			</div>
			{/* </div> 11 */}
		</div>
	)
}

export default OrderDescription
