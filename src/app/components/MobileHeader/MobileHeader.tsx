'use client'

import { faHeart } from '@fortawesome/free-regular-svg-icons'
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import { useState } from 'react'
import styleMHead from './MobileHeader.module.scss'
import ModalMenu from './ModalMenu/ModalMenu'

const MobileHeader = () => {
	const [toggleMenu, setToggleMenu] = useState(false)
	return (
		<>
			<header className={styleMHead.header}>
				<div className={styleMHead.body}>
					<div className={styleMHead.column}>
						<div>
							<div>icon</div>
						</div>
					</div>
					<div className={styleMHead.column}>
						<div className={styleMHead.BuyLink}>
							<Link className={styleMHead.Link} href='#'>
								<FontAwesomeIcon
									className={styleMHead.icon}
									icon={faCartShopping}
								/>
							</Link>
							<Link className={styleMHead.Link} href='#'>
								<FontAwesomeIcon className={styleMHead.icon} icon={faHeart} />
							</Link>
							{/* <div className={styleMHead.user}></div> */}
							<div
								onClick={() => setToggleMenu(!toggleMenu)}
								className={styleMHead.menu}
							>
								<div className={styleMHead.burgerblock}>
									<span className={styleMHead.burgmenuSpan}></span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</header>
			<ModalMenu isActiveMenu={toggleMenu} />
		</>
	)
}

export default MobileHeader
