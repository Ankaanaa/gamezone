'use client'

import stylModalM from './ModalMenu.module.scss'
import './ModalMenu.scss'
const ModalMenu = (props: any) => {
	return (
		<div className={`modal ${props.isActiveMenu ? 'active' : ''}`}>
			<div className={stylModalM.modal__Content}>
				<nav>
					<ul className={stylModalM.modal__nav}>
						<li className={stylModalM.modal__link}>Home</li>
						<li className={stylModalM.modal__link}>Store</li>
						<li className={stylModalM.modal__link}>Home</li>
						<li className={stylModalM.modal__link}>Home</li>
					</ul>
				</nav>
			</div>
		</div>
	)
}

export default ModalMenu
