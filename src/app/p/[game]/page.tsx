export async function generateStaticParams() {
	const res = await fetch('http://localhost:3000/api/GameContent')

	if (!res.ok) {
		console.error('Error with call Api', res.statusText)
		return []
	}

	const content = await res.json()

	return content.map((item: { name: string }) => ({
		game: item.name,
	}))
}
export async function generateMetadata({
	params,
}: {
	params: { game: string }
}) {
	const res = await fetch(
		`http://localhost:3000/api/GameContent/${params.game}`
	)
	if (!res.ok) {
		console.error('Error with call Api', res.statusText)
		return []
	}

	const game = await res.json()

	return {
		title: game.name,
		description: game.description,
	}
}

export default function Game() {
	return (
		<div>
			<div>1221</div>
		</div>
	)
}
