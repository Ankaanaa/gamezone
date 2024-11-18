import style from './AccountInfo.module.scss'
interface props {
	name: string | null | undefined
	id: string | undefined
	email: string | null | undefined
}
const AccountInfo = (props: props) => {
	return (
		<div className={style.account}>
			<div className={style.account_balanceBlock}>
				<div className={style.account_balanceText}>Balance</div>
				<div className={style.account_balanceMoney}>0.00$</div>
			</div>
			<div className={style.account_userBlock}>
				<span className={style.account_IdText}>ID:</span>
				<span className={style.account_userID}>
					{(Math.random() * 1000) / 2}
				</span>
			</div>
		</div>
	)
}

export default AccountInfo
