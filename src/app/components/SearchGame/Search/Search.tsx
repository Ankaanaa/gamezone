'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import style from './Search.module.scss'
interface ImgAndName {
	name: string
	img: string
}
interface props {
	// names: string[]
	games: ImgAndName[]
}

const SearchAndResult = (props: props) => {
	const [search, setSearch] = useState('')
	const [focus, setFocus] = useState(false)
	const handleMouseDown = (e: any) => {
		e.preventDefault()
	}
	const ResultModal = props.games
		.filter(el => el.name.toLowerCase().includes(search.toLowerCase()))
		.filter(el => el.name.length > 0)
		.slice(0, 4)
		.map((el, index) => {
			return (
				<Link key={index} href={`/p/${el.name}`}>
					<div onMouseDown={handleMouseDown} className={style.result__block}>
						<div className={style.search__img}>
							<Image
								className={style.search__imgGame}
								width={3000}
								height={3000}
								alt={el.name}
								src={el.img}
							/>
						</div>
						<li className={style.result__name}>{el.name}</li>
					</div>
				</Link>
			)
		})
	return (
		<div className={style.search__block}>
			<div>
				<input
					className={style.search}
					value={search}
					placeholder='Search in shop'
					onFocus={() => setFocus(true)}
					onBlur={() => setFocus(false)}
					onChange={e => {
						setSearch(e.target.value)
					}}
					type='text'
				/>
			</div>
			{search.length > 1 && focus && (
				<div className={style.result}>
					<ul>{ResultModal}</ul>
				</div>
			)}
		</div>
	)
}

export default SearchAndResult
