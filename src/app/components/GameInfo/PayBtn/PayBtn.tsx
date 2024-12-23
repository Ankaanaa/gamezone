'use client'
import { toggleModal } from '@/app/lib/features/modal/modalSlice'
import { AppDispatch } from '@/app/lib/store'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useDispatch } from 'react-redux'
import styleGameInfo from '../GameInfo.module.scss'
const PayBtn = () => {
	const session = useSession()
	const router = useRouter()
	const Buy = () => {
		if (!session.data) {
			router.push('/signin')
		} else {
			dispatch(toggleModal())
		}
	}
	const dispatch: AppDispatch = useDispatch()
	return (
		<button onClick={() => Buy()} className={styleGameInfo.Game__btn}>
			Buy Now
		</button>
	)
}

export default PayBtn
