import Image from 'next/image'
import './Pegi.scss'
const Pegi18 = () => {
	return (
		<div className='Pegi'>
			<Image
				className='Pegi__img'
				src='https://i.postimg.cc/Sj095P5W/1677px-PEGI-18-svg.png'
				width={100}
				height={100}
				alt='pegi'
			/>
			<div className='Pegi__text'>
				Violence <br /> Bad language
			</div>
		</div>
	)
}

export default Pegi18
