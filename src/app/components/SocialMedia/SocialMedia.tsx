import Image from 'next/image'
import style from './Social.module.scss'

interface social {
	title: string
	text: string
	img: string
	span: string
	spanTwo: string
}
interface props {
	social: social
}
const SocialMedia = (props: props) => {
	return (
		<div className={style.socialMedia}>
			<div className={style.socialMedia__title}>
				{props.social.title}
				<span className={style.socialMedia__promo}>{props.social.span}</span>
			</div>
			<div className={style.socialMedia__text}>
				{props.social.text}
				<span className={style.socialMedia__spantwo}>
					{props.social.spanTwo}
				</span>
			</div>
			<div className={style.socialMedia__button}>Перейти</div>
			<div className={style.socialMedia__icon}>
				<Image src={props.social.img} alt='social' width={150} height={150} />
			</div>
		</div>
	)
}

export default SocialMedia
