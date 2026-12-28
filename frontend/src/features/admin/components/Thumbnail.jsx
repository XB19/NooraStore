export default function Thumbnail({ src }) {
  return src ? <img className="ap-thumb" src={src} alt="" /> : <span className="ap-empty-thumb"></span>
}
