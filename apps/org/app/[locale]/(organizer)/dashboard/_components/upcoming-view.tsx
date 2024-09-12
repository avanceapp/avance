export default function UpcomingView() {
  const date = new Date().toISOString()
  return <>Happening soon : {date}</>
}
