import {
	faInstagram,
	faLinkedin,
	faXTwitter,
} from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import styleFooter from './Footer.module.scss'
import Nav from './nav/Nav'
const Footer = () => {
	const resources = [
		'Support-A-Creator',
		'Careers',
		'Company',
		'Contact us',
		'Blog',
		'Submit your game',
		'Career opportunities',
		'About us',
		'All games',
	]
	const support = [
		'Help',
		'Wiki',
		'API reference',
		'Give feedback',
		'Report a bug',
	]
	return (
		<footer className={styleFooter.footer}>
			<div className={styleFooter.media}>
				<FontAwesomeIcon className={styleFooter.icon} icon={faInstagram} />
				<FontAwesomeIcon className={styleFooter.icon} icon={faXTwitter} />
				<FontAwesomeIcon className={styleFooter.icon} icon={faLinkedin} />
			</div>
			<section>
				<h5 className={styleFooter.resources}>Resources</h5>
				<div className={styleFooter.body}>
					<Nav resources={resources.slice(0, -3)} />
					<Nav resources={resources.slice(4, -2)} />
					<Nav resources={resources.slice(7)} />
				</div>
			</section>
			<section>
				<h5 className={styleFooter.resources}>Support</h5>
				<div className={styleFooter.body__two}>
					<Nav resources={support.slice(0, -2)} />
					<Nav resources={support.slice(3)} />
				</div>
			</section>
			<div className={styleFooter.line}></div>
			<div className={styleFooter.copyrate}>
				<p>
					&copy; 2024 Your Company Name. All rights reserved. This website and
					its contents are the intellectual property of Your Company Name.
					Unauthorized use, distribution, or reproduction of any content is
					strictly prohibited. For inquiries, please contact us at
					info@yourcompany.com.
				</p>
				<p>
					Disclaimer: All trademarks, logos, and images are property of their
					respective owners. This website may contain affiliate links, which
					means we may earn a commission for purchases made through these links.
					Your privacy is important to us. Please review our privacy policy for
					more details.
				</p>
			</div>
			<nav className={styleFooter.privacy}>
				<Link className={styleFooter.privacy__link} href='#'>
					Terms of Service
				</Link>
				<Link className={styleFooter.privacy__link} href='#'>
					Privacy Policy
				</Link>
				<Link className={styleFooter.privacy__link} href='#'>
					Store Refund Policy
				</Link>
			</nav>
		</footer>
	)
}

export default Footer
