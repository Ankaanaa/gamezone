
import GameStore from '../../GameStore'


export default function GET(req:Request, {params}: {params:{category:string[], price:{up:number, down:number}, platform:{mac:boolean, windows:boolean}, mode:'showDefaultGame' | 'filterActive'}}) {
    const search = GameStore.filter((elf) => {
        const filter = params
        const genres = elf.genres.split(' ')
        if(filter.category.length > 0) {
           return filter.category.filter((el) => el === elf.genres)
        } else {
            return true
        }
        
    }).filter((platform) => {
        const filterPlatform = params.platform

        if(!filterPlatform.mac && !filterPlatform.windows) {
            return true
        }

        if(filterPlatform.mac && filterPlatform.windows) {
            return platform.windows === filterPlatform.windows && platform.mac === filterPlatform.mac
        }else {
            if(filterPlatform.mac && !filterPlatform.windows) {
                return platform.windows !== filterPlatform.windows && platform.mac === filterPlatform.mac
            } else {
                return platform.windows === filterPlatform.windows && platform.mac !== filterPlatform.mac
            }
        }
    }).filter((el) => {
        const price = params.price
        if(price.down === 0 && price.up === 0) {
            return true
        }

        if(el.promo) {
            const GPrice = Number(el.price)
            const GPromo = Number(el.promo)
            const PromoPrice = Math.abs(((GPrice * GPromo) / 100 - GPrice)).toFixed(2)
            const promoPriceAsNumber = Number(PromoPrice)

            if(price.down < promoPriceAsNumber) {

            } else {
                return []
            }


        } else {
            if(price.down < Number(el.price)) {
                if(price.up !== 0 && price.down > price.up) {
                    return []
                }
    
            } else {
                return []
            }
        }

    })
}