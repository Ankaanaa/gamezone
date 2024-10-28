import '../../SystemRequirementGame.scss'

const InfoSystem = (props: any) => {
	console.log(props.OC)
	return (
		<div className={`System__column ${props.mac ? 'mac' : ''}`}>
			<div className='System__items'>
				<h5 className='System__min'>{props.Requirement}</h5>
				<div className='System__info'>
					<div>OS version</div>
					<div className='System__tech'>{props.OC}</div>
				</div>
				<div className='System__info'>
					<div>CPU</div>
					<div className='System__tech'>{props.CPU}</div>
				</div>
				<div className='System__info'>
					<div>Memory</div>
					<div className='System__tech'>{props.Memory}</div>
				</div>
				<div className='System__info'>
					<div>GPU</div>
					<div className='System__tech'>{props.GPU}</div>
				</div>
				{props.DirectX && (
					<div className='System__info'>
						<div>DirectX</div>
						<div className='System__tech'>DirectX {props.DirectX}</div>
					</div>
				)}

				<div className='System__info'>
					<div>Storage</div>
					<div className='System__tech'>{props.Storage}</div>
				</div>
			</div>
		</div>
	)
}

export default InfoSystem
