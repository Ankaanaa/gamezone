'use client'

import Image from 'next/image'
import { useState } from 'react'
import styleGameC from './GameContent.module.scss'
import './GameContentActive.scss'
const GameContent = (props: any) => {
	const [fullPhoto, setFullPhoto] = useState<any>(props.gallery[0])
	const [scrollPhotos, setScrollPhotos] = useState<any>(props.gallery)
	const [counter, setCounter] = useState<any>(0)

	const ChangePhotoRight = (direction: string) => {
		if (direction === 'right') {
			if (counter === 4) {
				setCounter((prev: number) => {
					const newCount = 0
					setFullPhoto(scrollPhotos[newCount])
					return newCount
				})
			} else {
				// Иначе увеличиваем счётчик
				setCounter((prev: number) => {
					const newCount = prev + 1
					setFullPhoto(scrollPhotos[newCount])
					return newCount
				})
			}
		} else if (direction === 'left') {
			if (counter === 0) {
				setCounter((prev: number) => {
					const newCount = 4
					setFullPhoto(scrollPhotos[newCount])
					return newCount
				})
			} else {
				// Иначе уменьшаем счётчик
				setCounter((prev: number) => {
					const newCount = prev - 1
					setFullPhoto(scrollPhotos[newCount])
					return newCount
				})
			}
		}
	}

	const showFullImage = (photo: string, index: number) => {
		setFullPhoto(() => {
			setCounter(index)
			return photo
		})
	}

	const stands = props.gallery.map((el: any, index: number) => {
		const photo = [
			{
				photo: el,
				id: index,
			},
		]
		return photo.map((el: any) => {
			return (
				<div
					key={el.photo}
					onClick={() => showFullImage(el.photo, el.id)}
					className={`GameC__column ${fullPhoto === el.photo ? 'active' : ''}`}
				>
					<Image
						className='GameC__img'
						width={300}
						height={200}
						alt='kratos'
						src={el.photo}
					/>
				</div>
			)
		})
	})
	return (
		<div className={styleGameC.GameC}>
			<div className={styleGameC.GameC__blockPhoto}>
				<Image
					className={`GameC__fullPhoto ${fullPhoto ? 'actived' : ''}`}
					src={fullPhoto}
					width={890}
					height={500}
					alt='photo'
				/>
			</div>
			<div className={styleGameC.GameC__gallery}>
				<div
					onClick={() => ChangePhotoRight('right')}
					className={styleGameC.ScrollRight}
				>
					{'>'}
				</div>
				<div
					onClick={() => ChangePhotoRight('left')}
					className={styleGameC.ScrollLeft}
				>
					{'<'}
				</div>
				{stands}
			</div>
		</div>
	)
}

export default GameContent
