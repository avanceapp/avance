export default function NowView() {
  const date = new Date().toISOString()
  return <>Happening right now : {date}</>
}
