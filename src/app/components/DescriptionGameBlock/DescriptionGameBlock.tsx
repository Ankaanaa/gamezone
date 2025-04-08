'use client'

import { useMDXComponents } from '@/app/mdx-components'
import { MDXProvider } from '@mdx-js/react'
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote'
import { serialize } from 'next-mdx-remote/serialize'
import { useEffect, useState } from 'react'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import style from './desc.module.scss'
const DescriptionGameBlock = (props: any) => {
	const [gameContent, setGameContent] =
		useState<MDXRemoteSerializeResult | null>(null)
	useEffect(() => {
		const baseUrl =
			process.env.NODE_ENV === 'development'
				? 'http://localhost:3000'
				: process.env.NEXT_PUBLIC_SITE_URL
		const ContenGameFetch = async () => {
			const res = await fetch(`${baseUrl}/api/${props.name}`)
			if (!res.ok) {
				console.error('Error with call Api', res.statusText)
				return []
			}
			const content = await res.json()
			const mdxContent = await serialize(content.text, {
				mdxOptions: {
					remarkPlugins: [remarkGfm, remarkParse],
					rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings],
					format: 'mdx',
				},
			})

			setGameContent(mdxContent)
		}
		ContenGameFetch()
	}, [])
	return (
		<div style={{ marginTop: '50px', width: '850px' }}>
			<MDXProvider components={useMDXComponents({})}>
				{gameContent && (
					<div className={style.container}>
						<MDXRemote {...gameContent} />
					</div>
				)}
			</MDXProvider>
		</div>
	)
}

export default DescriptionGameBlock
