import {Link} from "@tanstack/react-router";
import {Menu} from "lucide-react";

export const Navbar = () => {
    return (
        <nav className="navbar bg-base-100 md:px-4">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost md:hidden">
                        <Menu />
                    </div>
                    <ul tabIndex={-1} className="menu dropdown-content bg-base-200 z-1 mt-3 p-1 w-64 shadow">
                        <li>
                            <Link to='/today-games'>Today</Link>
                        </li>
                        <li>
                            <Link to='/teams'>Teams</Link>
                        </li>
                    </ul>
                </div>
                <Link
                    className="hidden text-primary hover:text-secondary transition-colors duration-200 md:flex md:text-3xl md:font-bold"
                    to='/'>
                    pucktracker<span className="text-accent">.</span>
                </Link>
            </div>
            <div className="navbar-center">
                <Link className="text-3xl text-primary font-bold md:hidden" to='/'>pucktracker
                    <span className="text-accent">.</span>
                </Link>
            </div>
            <div className="navbar-end">
                <ul className="hidden md:flex md:menu md:menu-horizontal">
                    <li>
                        <Link to='/today-games'>Today</Link>
                    </li>
                    <li>
                        <Link to='/teams'>Teams</Link>
                    </li>
                </ul>
            </div>
        </nav>
    )
}
