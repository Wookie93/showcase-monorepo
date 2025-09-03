import Link from "next/link"

 
     const items = [
        {
          title: "Test",
          url: "/dashboard/testBoard",
        },
      ]

 const NavLinks = () => {
    return (
        <>
        {items.map((item) => (
            <Link href={item.url} key={item.title}>
                <span>{item.title}</span>
            </Link>
        ))}
        </>
    )
 }

 export default NavLinks