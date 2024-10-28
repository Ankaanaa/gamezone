import Image from 'next/image'
import '../Pegi/Pegi.scss'
const Pegi16 = () => {
	return (
		<div className='Pegi'>
			<Image
				className='Pegi__img'
				src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDWgoxLPJNtSfkuPoXdF0DOZd3K0-tpzmgFQ&s'
				width={100}
				height={100}
				alt='pegi'
			/>
			<div className='Pegi__text'>
				Nudity, Strong Violence, Use of <br /> Alcohol/Tobacco
			</div>
		</div>
	)
}

export default Pegi16
