import { Link } from "react-router"

const Header = () => {
  return (
    <header className="w-full py-3 px-[100px] bg-white shadow-lg h-[60px] fixed top-0 flex justify-between z-10">
        <nav className="h-full">
            <ul className="flex gap-5 h-full items-center">
                <li><Link className="uppercase" to="/">Home</Link></li>
                <li><Link className="uppercase" to="/story">Story</Link></li>
                <li><Link className="uppercase" to="/category">Categories</Link></li>
                <li><Link className="uppercase" to="/shop">Shop</Link></li>
            </ul>
        </nav>
        <div>
            <h1 className="text-2xl font-bold">STYNRA</h1>
        </div>
        <nav className="h-full">
            <ul className="flex gap-5 h-full items-center">
                <li><Link className="uppercase" to="/search"><i className="fa-solid fa-magnifying-glass me-1"></i>Search</Link></li>
                <li><Link className="uppercase" to="/contact">Contact</Link></li>
                <li><Link className="uppercase" to="/page">Page</Link></li>
                <li><Link className="uppercase " to="/user"><i className="fa-solid fa-user"></i></Link></li>
                <li><Link className="uppercase " to="/user"><i className="fa-solid fa-bag-shopping"></i></Link></li>
            </ul>
        </nav>
    </header>
  )
}

export default Header