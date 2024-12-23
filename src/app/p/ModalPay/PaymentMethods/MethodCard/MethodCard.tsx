'use client'

import { imageCard } from '@/app/api/GameStore'
import { faCircleQuestion } from '@fortawesome/free-regular-svg-icons'
import { faCreditCard } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useState } from 'react'
import CardImg from './CardImg/CardImg'
import style from './MethodCard.module.scss'
import './MethodCard.scss'

const MethodCard = (props: any) => {
	const [isChecked, setIsChecked] = useState(0)
	const [saveOrNot, setSaveOrNot] = useState(0)
	const [cardNumber, setCardNumber] = useState('')
	const [nameCardOnCard, setNameCardOnCard] = useState('')
	const [term, setTerm] = useState('')
	const [cvv, setCvv] = useState('')

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		let inputValue = e.target.value.replace(/\D/g, '')

		if (inputValue.length > 2) {
			inputValue = `${inputValue.slice(0, 2)}/${inputValue.slice(2, 4)}`
		}
		setTerm(inputValue)
	}
	const handleChangeNumberCard = (e: React.ChangeEvent<HTMLInputElement>) => {
		let value = e.target.value.replace(/\D/g, '')

		if (value.length > 4 || value.length > 8) {
			value = `${value.slice(0, 4)}-${value.slice(4, 8)}-${value.slice(
				8,
				12
			)}-${value.slice(12, 16)}`
		}
		setCardNumber(value)
	}
	return (
		<div className={style.Card}>
			<div onClick={() => setIsChecked(1)} className={style.Card__info}>
				<div>
					<input
						checked={isChecked == 1}
						onChange={() => setIsChecked(1)}
						className={style.input}
						type='checkbox'
					/>
				</div>
				<div className={style.iconBlock}>
					<FontAwesomeIcon className={style.icon} icon={faCreditCard} />
				</div>
				<div className={style.card__title}>Credit card</div>
			</div>
			{isChecked === 1 && (
				<div className={style.CardDetailsForm__fon}>
					<div className={style.CardDetailsForm}>
						<div className={style.CardDetailsForm__infoBlock}>
							<div className={style.CardDetailsForm__info}>
								Information on card
							</div>
							<div>
								{imageCard.map((el: string) => {
									return <CardImg img={el} />
								})}
							</div>
						</div>
						<form>
							<div className={style.custom__inputBlock}>
								<label
									htmlFor='inputId'
									className={`custom__label ${cardNumber && 'label_Focus'}`}
								>
									Numbers card <span className='custom__star'>*</span>
								</label>
								<input
									id='inputId'
									value={cardNumber}
									onChange={handleChangeNumberCard}
									className={style.custom__Holder}
									type='text'
									maxLength={20}
								/>
							</div>
							<div className={style.custom__inputBlock}>
								<label
									htmlFor='inputIdTwo'
									className={`custom__label ${
										nameCardOnCard && 'label_FocusTwo'
									}`}
								>
									Name on card <span className='custom__star'>*</span>
								</label>
								<input
									id='inputIdTwo'
									value={nameCardOnCard}
									onChange={e => setNameCardOnCard(e.target.value)}
									className={style.custom__Holder}
									type='string'
								/>
							</div>
							<div className={style.CardDetails__CvvTerm}>
								<div className={style.CardDetails__block}>
									<label
										htmlFor='term'
										className={`custom__labelTerm ${term && 'label_FocusTerm'}`}
									>
										Validity period <span className='custom__star'>*</span>
									</label>
									<input
										maxLength={5}
										id='term'
										value={term}
										onChange={handleChange}
										className={style.CardDetails__term}
										type='text'
									/>
								</div>
								<div className={style.CardDetails__block}>
									<label
										htmlFor='cvv'
										className={`custom__labelCvv ${cvv && 'label_FocusCvv'}`}
									>
										CVV <span className='custom__star'>*</span>
									</label>
									<FontAwesomeIcon
										className='custom__questionCvv'
										icon={faCircleQuestion}
									/>
									<div className='custom__answerCvv'>
										This three or four digit code is located on the back of your
										card.
									</div>
									<input
										maxLength={4}
										id='cvv'
										value={cvv}
										onChange={e => setCvv(e.target.value)}
										type='password'
										className={style.CardDetails__cvv}
									/>
								</div>
							</div>
							<div className={style.CardDetails__SaveMethod}>
								<div className={style.CardDetails__Required}>
									<span className='custom__star'>*</span>
									Required: Save this method for future purchases?
								</div>
								<div className={style.CardDetails__SaveOrNotBlock}>
									<input
										id='save'
										className={style.input}
										checked={saveOrNot === 1}
										onChange={() => setSaveOrNot(1)}
										type='checkbox'
									/>
									<label htmlFor='save' className={style.saveData}>
										Yes
									</label>
									<input
										id='noSave'
										checked={saveOrNot === 2}
										onChange={() => setSaveOrNot(2)}
										className={style.input}
										type='checkbox'
									/>
									<label htmlFor='noSave' className={style.noSave}>
										Not
									</label>
								</div>
								<div className={style.saveDocum}>
									Saving your payment information will make this payment method
									your default for all purchases. You can delete your payment
									information from this screen or by logging into your account
									and selecting Manage Payments in your settings. Learn more.
								</div>
							</div>
						</form>
					</div>
				</div>
			)}
		</div>
	)
}

export default MethodCard
