import Image from "next/image"
import Link from "next/link"

const Logo = () => {
    return (
        <Link href="/">
            <Image src={"/images/openStockInventory.jpg"} alt="logo" width={40} height={40} className="block dark:hidden" />
            <Image src={"/images/openStockInventory.jpg"} alt="logo" width={40} height={40} className="hidden dark:block" />
        </Link>
    )
}

export default Logo