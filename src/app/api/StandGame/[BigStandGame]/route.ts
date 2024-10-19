import { NextResponse } from 'next/server'
import GameStore from '../../GameStore'

export async function GET(req: Request, {params} : {params: {BigStandGame: string}}) {
    const IdGame = params.BigStandGame
    const FindWhatShow = GameStore.find((game) => game.id.toString() === IdGame.toString())

    if(!FindWhatShow) {
        return NextResponse.json({ message: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json(FindWhatShow)
}