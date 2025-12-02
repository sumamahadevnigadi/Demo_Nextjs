import Link from "next/link";

type NavbarProps = {
    text: string
}

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">
                <img src="/favicon.ico" width="50" height="50" alt="Logo" />
            </div>
            <ul className="nav-links">
                <li><Link href='./'>Home</Link></li>
                <li><Link href='./products'>Products</Link></li>
            </ul>
        </nav>
    );
}