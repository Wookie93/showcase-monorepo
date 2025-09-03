import { JSX, SVGProps } from "react"

const SettingsIco = (props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={4}
      height={16}
      fill="none"
      {...props}
    >
      <circle cx={1.846} cy={1.846} r={1.846} fill="#828FA3" />
      <circle cx={1.846} cy={8} r={1.846} fill="#828FA3" />
      <circle cx={1.846} cy={14.154} r={1.846} fill="#828FA3" />
    </svg>
  )
  export default SettingsIco