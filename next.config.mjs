/** @type {import('next').NextConfig} */
const nextConfig = {
	eslint: {
		ignoreDuringBuilds: true,
	},
	typescript: {
		ignoreBuildErrors: true,
	},
	reactStrictMode: true,
	images: {
		remotePatterns: [
			'i.postimg.cc',
			'image.api.playstation.com',
			'www.goha.ru',
			'shared.akamai.steamstatic.com',
			'gaming-cdn.com',
			'cdn2.unrealengine.com',
			'static0.gamerantimages.com',
			'img.neoseeker.com',
			'hyperpc.ae',
			'platform.polygon.com',
			'ithardware.pl',
			'techcrunch.com',
			'i.redd.it',
			'grantlaur.com',
			'www.gamersyde.com',
			'i.guim.co.uk',
			'encrypted-tbn0.gstatic.com',
			'pliki.ppe.pl',
			'lh3.googleusercontent.com',
			'shared.fastly.steamstatic.com',
			'shared.cloudflare.steamstatic.com',
			'uploads.jovemnerd.com.br',
			'i.pcmag.com',
			'hips.hearstapps.com',
			'cdn.hobbyconsolas.com',
		].map(domain => ({
			protocol: 'https',
			hostname: domain,
		})),
	},
}

export default nextConfig
