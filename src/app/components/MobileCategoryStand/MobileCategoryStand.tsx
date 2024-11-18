'use client'
import { A11y, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/swiper-bundle.css'
import CategoryStand from '../CategoryStand/CategoryStand'
import style from './MobileCategoryStand.module.scss'
const MobileCategoryStand = (props: any) => {
	const CategoryTopSellers = 'Top Sellers'
	const CategoryMostPlayed = 'Most Played'
	const CategoryTopPlayerRated = 'Top Player Rated'
	return (
		<Swiper
			className={style.SwiperMobile}
			modules={[Pagination, A11y]}
			spaceBetween={10}
			pagination={{ clickable: true }}
			// slidesPerGroup={1}
			// slidesPerView={2.4}
			breakpoints={{
				// На экранах больше 1200px показывать 5 слайдов и перелистывать по 5
				947: {
					slidesPerView: 2.4,
					slidesPerGroup: 1,
				},
				774: {
					slidesPerView: 2,
					slidesPerGroup: 1,
				},
				503: {
					slidesPerView: 1.3,
					slidesPerGroup: 1,
				},
				0: {
					slidesPerView: 1,
					slidesPerGroup: 1,
				},
			}}
			watchSlidesProgress={true}
			onSwiper={swiper => console.log(swiper)}
		>
			<SwiperSlide>
				<CategoryStand
					category={CategoryTopSellers}
					game={props.filterForCategory}
				/>
			</SwiperSlide>
			<SwiperSlide>
				<CategoryStand
					category={CategoryMostPlayed}
					game={props.FilterMostPlayed}
				/>
			</SwiperSlide>
			<SwiperSlide>
				<CategoryStand
					category={CategoryTopPlayerRated}
					game={props.filterTopPlayerRated}
				/>
			</SwiperSlide>
		</Swiper>
	)
}

export default MobileCategoryStand
