import { NextResponse } from 'next/server'
import GameStore from '../../GameStore'



export  function GET(res: Request, {params} : {params: {game: string}}) {
    const gameName = params.game

    const FindBlockWithGame = GameStore.find((game) => game.name === gameName)

    if(!FindBlockWithGame) {
        return NextResponse.json({message: 'Product not found'}, {status : 404})
    }

    return NextResponse.json(FindBlockWithGame)

}