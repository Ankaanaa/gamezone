import { NextResponse } from 'next/server'
import GameStore from '../../GameStore'

export async function GET(req: Request, {params} : {params: {BigStandGame: string}}) {
    // const IdGame = params.BigStandGame
    const { BigStandGame } = params;
    const FindWhatShow = GameStore.find((game) => game.id.toString() === BigStandGame.toString())

    if(!FindWhatShow) {
        return NextResponse.json({ message: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json(FindWhatShow)
}