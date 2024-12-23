'use client'

import { toggleModal } from '@/app/lib/features/modal/modalSlice'
import { AppDispatch, RootState } from '@/app/lib/store'
import { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import style from './Modal.module.scss'
import OrderDescription from './OrderDescription/OrderDescription'
import PaymentMethods from './PaymentMethods/PaymentMethods'
interface OrderDescriptionInter {
	img: string
	name: string
	price: string
	promo?: string
}
const ModalPay = (props: OrderDescriptionInter) => {
	const state = useSelector((state: RootState) => state.modal.isModal)
	const dispatch: AppDispatch = useDispatch()
	const ref = useRef()
	return (
		<>
			{state && (
				<div onClick={() => dispatch(toggleModal())} className={style.modal}>
					<div onClick={e => e.stopPropagation()} className={style.modal__body}>
						<div className={style.modal__column}>
							<PaymentMethods />
						</div>
						<div className={style.modal__column2}>
							<OrderDescription
								price={props.price}
								name={props.name}
								promo={props.promo}
								img={props.img}
							/>
						</div>
					</div>
				</div>
			)}
		</>
	)
}

export default ModalPay
