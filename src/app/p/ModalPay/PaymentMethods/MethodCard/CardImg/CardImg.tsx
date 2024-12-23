import Image from 'next/image'
import style from '../MethodCard.module.scss'

interface props {
	img: string
}
const CardImg = (props: props) => {
	return (
		<div className={style.CardDetailsForm__imageBlock}>
			<Image
				src={props.img}
				className={style.CardDetailsForm__image}
				alt='card'
				width={1000}
				height={1000}
			/>
		</div>
	)
}

export default CardImg
