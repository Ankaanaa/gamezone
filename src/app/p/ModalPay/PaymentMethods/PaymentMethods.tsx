import { faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import MethodCard from './MethodCard/MethodCard'
import style from './PaymentMethods.module.scss'
const PaymentMethods = async () => {
	return (
		<div className={style.PayMethods}>
			<div className={style.PayM_block}>
				<div className={style.PayM_title}>Payments</div>
				<div className={style.PayM_userBlock}>
					<FontAwesomeIcon className={style.PayM_user} icon={faUser} />
					{/* {session.data?.user?.name} */}
					user
				</div>
			</div>
			<div className={style.PayM_options}>
				<div className={style.PayM_options__title}>Payment methods</div>
				<div className={style.PayM_methods}>
					<MethodCard />
				</div>
			</div>
		</div>
	)
}

export default PaymentMethods
