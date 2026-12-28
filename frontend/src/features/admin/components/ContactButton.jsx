const STYLE = { flex: 1, justifyContent: 'center', fontSize: 12.5, padding: 9 }

export default function ContactButton({ href, children }) {
  const external = href.startsWith('https:') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return <a href={href} className="btn btn-outline" style={STYLE} {...external}>{children}</a>
}
