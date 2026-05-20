'use client'

import { useEffect, useState } from 'react'
import Platforms from '../Platforms/Platforms'
import Price from '../Price/Price'
import Categories from './Categories/Categories'
import style from './Filter.module.scss'
interface genre {
	genres: string
}
const Filter = () => {
	const [genres, setGenres] = useState<genre[]>([])
	useEffect(() => {
		const LoadingGameGenres = async () => {
			const res = await fetch('http://localhost:3000/api/search')
			if (!res.ok) {
				console.error('Error', res.statusText)
				return {}
			}
			const genre: genre[] = await res.json()
			const genres = genre.map(el => {
				return {
					genres: el.genres,
				}
			})
			setGenres(genres)
		}
		LoadingGameGenres()
	}, [])
	return (
		<div className={style.filter}>
			<div className={style.filter__title}>Categories</div>
			<div className={style.filter__categories}>
				<Categories genre={genres} />
			</div>
			<div className={style.filter__platforms}>Platforms</div>
			<div className={style.filter__categories}>
				<Platforms />
			</div>
			<div className={style.filter__platforms}>Price</div>
			<div className={style.filter__categories}>
				<Price />
			</div>
		</div>
	)
}

export default Filter
