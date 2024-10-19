import { faHeart } from '@fortawesome/free-regular-svg-icons'
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import styleHeader from './Header.module.scss'

const Header = () => {
	return (
		<header className={styleHeader.header}>
			<div className={styleHeader.body}>
				<div className={styleHeader.column}>
					<nav>
						<Link className={styleHeader.navLink} href='#'>
							Home
						</Link>
						<Link className={styleHeader.navLink} href='#'>
							Store
						</Link>
						<Link className={styleHeader.navLink} href='#'>
							Streams
						</Link>
					</nav>
				</div>
				<div className={styleHeader.column}>
					<div className={styleHeader.BuyLink}>
						<Link className={styleHeader.Link} href='#'>
							<FontAwesomeIcon
								className={styleHeader.icon}
								icon={faCartShopping}
							/>
						</Link>
						<Link className={styleHeader.Link} href='#'>
							<FontAwesomeIcon className={styleHeader.icon} icon={faHeart} />
						</Link>
						<div className={styleHeader.user}></div>
					</div>
				</div>
			</div>
		</header>
	)
}

export default Header
