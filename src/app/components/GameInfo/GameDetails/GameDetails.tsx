import { faApple, faWindows } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import './GameDetails.scss'
const GameDetails = (props: any) => {
	return (
		<div className='GameDetails'>
			<div className='GameDetails__column'>
				<div className='GameDetails__detail'>Developer</div>
				<div className='GameDetails__info'>{props.developer}</div>
			</div>
			<div className='GameDetails__line'></div>
			<div className='GameDetails__column'>
				<div className='GameDetails__detail'>Publisher</div>
				<div className='GameDetails__info'>{props.publisher}</div>
			</div>
			<div className='GameDetails__line'></div>
			<div className='GameDetails__column'>
				<div className='GameDetails__detail'>Release Date</div>
				<div className='GameDetails__info'>{props.releaseDate}</div>
			</div>
			<div className='GameDetails__line'></div>
			<div className='GameDetails__column'>
				<div className='GameDetails__detail'>Platform</div>
				<div className='GameDetails__info'>
					{props.windows && (
						<FontAwesomeIcon className='GameDetails__icon' icon={faWindows} />
					)}
					{props.mac && (
						<FontAwesomeIcon className='GameDetails__icon' icon={faApple} />
					)}
				</div>
			</div>
			<div className='GameDetails__line'></div>
		</div>
	)
}

export default GameDetails
