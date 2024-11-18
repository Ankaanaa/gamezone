import { auth } from '@/app/auth'
import Image from 'next/image'
import AccountInfo from './AccountInfo/AccountInfo'
import stPr from './profile.module.scss'
export default async function Profile() {
	const session = await auth()
	const maskEmail = (email: string) => {
		if (!email) {
			return null
		}
		const [username, domain] = email.split('@')
		const maskedUsername =
			username.length > 2
				? `${username[0]}***${username.length - 1}`
				: username[0] + '*'
		return `${maskedUsername}@${domain}`
	}
	return (
		<div className={stPr.profile}>
			<div className={stPr.imgBlock}>
				{session?.user?.image ? (
					<>
						<Image
							className={stPr.img}
							alt='userPhoto'
							src={session?.user?.image}
							width={150}
							height={200}
						/>
						<div className={stPr.name}>{session.user.name}</div>
					</>
				) : (
					<>
						<Image
							className={stPr.img}
							alt='userPhoto'
							src='https://i.postimg.cc/L432h5Tx/free-user-icon-3296-thumb.png'
							width={150}
							height={200}
						/>
						<div className={stPr.name}>{session?.user?.name}</div>
					</>
				)}
			</div>
			<div className={stPr.accountInfoTitle}>Account Information</div>
			<AccountInfo
				name={session?.user?.name}
				email={session?.user?.email}
				id={session?.user?.id}
			/>
			<div className={stPr.emailText}>Email Adress</div>
			{session?.user?.email && (
				<div className={stPr.userEmail}>{maskEmail(session?.user?.email)}</div>
			)}
		</div>
	)
}
