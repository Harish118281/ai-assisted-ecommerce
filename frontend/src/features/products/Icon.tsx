const paths = {
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  list: 'M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1',
  Audio:
    'M3 14v-2a9 9 0 0 1 18 0v2M3 13h4v8H5a2 2 0 0 1-2-2zM21 13h-4v8h2a2 2 0 0 0 2-2z',
  Footwear: 'M3 9l3-4 5 5 9 4q2 1 1 5H3q-2-3 0-10z M3 16h18M11 10l-2 2m5-1-2 2',
  Wearables:
    'M9 6h6q4 0 4 4v4q0 4-4 4H9q-4 0-4-4v-4q0-4 4-4z M8 6l1-4h6l1 4M8 18l1 4h6l1-4M12 9v3l2 1',
  Home: 'M3 11l9-8 9 8M5 10v11h5v-7h4v7h5V10',
  Mobiles: 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2zM11 18h2',
  Fashion: 'M8 3 2 6l2 6 3-2v11h10V10l3 2 2-6-6-3a4 4 0 0 1-8 0z',
  Electronics: 'M4 5h16v12H4zM4 17l-2 3h20l-2-3',
  Beauty: 'M8 8h8q2 0 2 2v11H6V10q0-2 2-2zM10 8V5h4v3M12 5V2h5M10 14h4M12 12v4',
  Kitchen: 'M3 7h14v7q0 6-7 6t-7-6zM17 8h2a3 3 0 0 1 0 6h-2M7 2v2m5-2v2',
  Stationery: 'M5 3h14v18H5zM9 3v18M3 7h3M3 12h3M3 17h3',
  cart: 'M2 3h3l3 13h11l3-10H6M9 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0M20 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  back: 'M20 12H4m7-7-7 7 7 7',
  bag: 'M4 7h16l1 14H3z M8 9V6a4 4 0 0 1 8 0v3',
}
export default function Icon({
  name,
  size = 20,
}: {
  name: string
  size?: number
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d={
          Object.hasOwn(paths, name)
            ? paths[name as keyof typeof paths]
            : paths.bag
        }
      />
    </svg>
  )
}
