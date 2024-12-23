'use client'

import { faHeart } from '@fortawesome/free-regular-svg-icons'
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { signOut, useSession } from 'next-auth/react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '../lib/store'
import styleHeader from './Header.module.scss'
import './Header.scss'
import ModalMenu from './MobileHeader/ModalMenu/ModalMenu'
const Header = () => {
	const favorites = useSelector((state: RootState) => state.favorites.games)
	const [toggleMenu, setToggleMenu] = useState(false)
	const [quent, setQuent] = useState<any>('')
	const session = useSession()
	useEffect(() => {
		setQuent(favorites)
	}, [favorites])
	// console.log(session)
	return (
		<>
			<header className={styleHeader.header}>
				<div className={styleHeader.body}>
					<div className={styleHeader.Logo}>
						<Image
							src='https://i.postimg.cc/bJPsGHdc/LOgGame.png'
							alt='logo'
							width={40}
							height={40}
						/>
					</div>
					<div className={`${styleHeader.columnOne} columnOne`}>
						<nav>
							<Link className={styleHeader.navLink} href='#'>
								Home
							</Link>
							<Link className={styleHeader.navLink} href='#'>
								Store
							</Link>
							<Link className={styleHeader.navLink} href='/browse'>
								Browse
							</Link>
							<Link className={styleHeader.navLink} href='/Profile'>
								Profile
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
							<Link className={styleHeader.Link} href={`/favorites`}>
								<FontAwesomeIcon className={styleHeader.icon} icon={faHeart} />
								<p className={styleHeader.favoritesQuent}>{quent.length}</p>
							</Link>
							{session?.data ? (
								<Link
									onClick={() => signOut({ callbackUrl: '/' })}
									className={styleHeader.Sign}
									href='#'
								>
									Sign out
								</Link>
							) : (
								<Link className={styleHeader.Sign} href='/api/auth/signin'>
									Sign in
								</Link>
							)}
							{session?.data?.user?.image ? (
								<div className={styleHeader.userAuth}>
									<Image
										className={styleHeader.imgUser}
										src={session.data.user.image}
										alt='user'
										width={44}
										height={44}
									/>
								</div>
							) : (
								<div className={styleHeader.user}></div>
							)}

							<div
								onClick={() => setToggleMenu(!toggleMenu)}
								className={styleHeader.menu}
							>
								<div className={styleHeader.burgerblock}>
									<span className={styleHeader.burgmenuSpan}></span>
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

export default Header
