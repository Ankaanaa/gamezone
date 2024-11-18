import Image from 'next/image'
import Link from 'next/link'
import style from './MobileStand.module.scss'
const MobileStand = (props: any) => {
	console.log(props)
	return (
		<Link href={`/p/${props.name}`}>
			<div className={style.body}>
				<div className={style.imgBlock}>
					<Image
						className={style.img}
						src={props.img}
						alt='game'
						width={500}
						height={500}
					/>
				</div>
				<div className={style.gameInfo}>
					<div className={style.available}>{props.available}</div>
					<div className={style.desc}>{props.smallDesc}</div>
					<div className={style.price}>{props.price}$</div>
				</div>
			</div>
		</Link>
	)
}

export default MobileStand
