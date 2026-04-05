export default function Navbar() {

    const navLinks = [
        { label: "Home", href: "/" },
        { label: "Menu", href: "/menu" },
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
    ]

    return (
        <div className="fixed w-full z-50 mt-2 ">

            <div className="max-w-7xl rounded-full flex items-center justify-between px-2 py-4">
                <h1 className="font-oswald text-2xl md:text-3xl text-primary">LOGO</h1>

                <nav className="bg-white/25 border border-white/35 px-8 rounded-full py-3">
                    <ul className="flex items-center gap-8">
                        <li>Home</li>
                        <li>Menu</li>
                        <li>About</li>
                        <li>Contact</li>
                    </ul>
                </nav>

                <button
                    className="bg-primary px-4 py-2 rounded text-dark"
                >
                    Login
                </button>
            </div>
        </div>
    )
}