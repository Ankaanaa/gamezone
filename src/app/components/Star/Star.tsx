import { faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import './Star.scss'

const Star = () => {
	return (
		<>
			<FontAwesomeIcon className='Game__star' icon={faStar} />
			<FontAwesomeIcon className='Game__star' icon={faStar} />
			<FontAwesomeIcon className='Game__star' icon={faStar} />
			<FontAwesomeIcon className='Game__star' icon={faStar} />
			<FontAwesomeIcon className='Game__star' icon={faStar} />
		</>
	)
}
export default Star
