import { NextResponse } from 'next/server'
import { MdxInfoGame } from '../GameStore'


export async function GET(req: Request, {params} : {params: {MdxInfoGame: string}}) {
    console.log(params.MdxInfoGame)
    const FindInfo = MdxInfoGame.find((el) => el.game === params.MdxInfoGame)

    if(!FindInfo) return NextResponse.json({message: 'cant not find'}, {status: 404})

    return NextResponse.json(FindInfo)
}