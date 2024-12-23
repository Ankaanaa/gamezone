import { auth } from '@/app/auth'
import Image from 'next/image'
import styleHeader from '../Header.module.scss'
const ImageSession = async () => {
	const session = await auth()

	return (
		<>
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
		</>
	)
}
