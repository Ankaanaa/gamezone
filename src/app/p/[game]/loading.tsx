import styleLoad from './Loading.module.scss'

export default function LoadingGame() {
	return (
		<>
			{/* <Header /> */}
			<div className={styleLoad.loading}>
				<div className={styleLoad.loading__text}>loading</div>
			</div>
		</>
	)
}
