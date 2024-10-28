import type { MDXComponents } from 'mdx/types'
import styleMdx from './Main.module.scss'
export function useMDXComponents(components: MDXComponents): MDXComponents {
	return {
		h1: ({ children }) => <h1 className={styleMdx.mdxH1}>{children}</h1>,
		p: ({ children }) => <p className={styleMdx.mdxP}>{children}</p>,
		ul: ({ children }) => <ul className={styleMdx.mdxUl}>{children}</ul>,
		li: ({ children }) => <li className={styleMdx.mdxLi}>{children}</li>,
		h2: ({ children }) => <h2 className={styleMdx.mdxH2}>{children}</h2>,
		...components,
	}
}
