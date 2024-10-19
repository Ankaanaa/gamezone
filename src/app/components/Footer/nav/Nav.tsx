import Link from 'next/link'
import styleFooter from '../Footer.module.scss'
const Nav = (props: any) => {
	return (
		<div className={styleFooter.column}>
			<nav className={styleFooter.nav}>
				<Link className={styleFooter.link} href='#'>
					{props.resources[0]}
				</Link>
				{props.resources[1] && (
					<Link className={styleFooter.link} href='#'>
						{props.resources[1]}
					</Link>
				)}
				{props.resources[2] && (
					<Link className={styleFooter.link} href='#'>
						{props.resources[2]}
					</Link>
				)}
				{props.resources[3] && (
					<Link className={styleFooter.link} href='#'>
						{props.resources[3]}
					</Link>
				)}
			</nav>
		</div>
	)
}

export default Nav
