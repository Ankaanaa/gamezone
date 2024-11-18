'use client'
import dynamic from 'next/dynamic'

import { A11y, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/swiper-bundle.css'
import styleScroll from './ScrollStand.module.scss'
import './ScrollStand.scss'
const GameLazy = dynamic(() => import('./Game/Game'), { ssr: false })

const ScrollStand = (props: any) => {
	return (
		<section className={styleScroll.Stand}>
			<div className={styleScroll.Stand__body}>
				<div>
					<div className={styleScroll.Stand__title}>Discover something new</div>
				</div>
				<div className={styleScroll.Stand__nav}>
					<div className={props.left}>{'<'}</div>
					<div className={props.right}>{'>'}</div>
				</div>
			</div>
			{/* <div className={styleScroll.clue}>Add to Wishlist</div> */}
			<Swiper
				modules={[Navigation, A11y]}
				navigation={{
					nextEl: `.${props.right}`,
					prevEl: `.${props.left}`,
				}}
				spaceBetween={0}
				// slidesPerGroup={5}
				// slidesPerView={5}
				breakpoints={{
					// На экранах больше 1200px показывать 5 слайдов и перелистывать по 5
					1330: {
						slidesPerView: 5,
						slidesPerGroup: 5,
					},
					1200: {
						slidesPerView: 4,
						slidesPerGroup: 4,
					},
					// На экранах от 768px до 1199px показывать 3 слайда и перелистывать по 3
					768: {
						slidesPerView: 3,
						slidesPerGroup: 3,
					},
					// На экранах меньше 768px показывать 1 слайд и перелистывать по 1
					556: {
						slidesPerView: 2,
						slidesPerGroup: 2,
					},
					0: {
						slidesPerView: 1,
						slidesPerGroup: 1,
					},
				}}
				watchSlidesProgress={true}
				onSwiper={swiper => console.log(swiper)}
			>
				{props.game.map((el: any, index: any) => {
					// debugger
					return (
						<SwiperSlide key={el.id}>
							<GameLazy
								description={el.smallDesc}
								price={el.price}
								name={el.name}
								img={el.img}
								promo={el.promo}
								id={el.id}
							/>
						</SwiperSlide>
					)
				})}
			</Swiper>
		</section>
	)
}

export default ScrollStand
