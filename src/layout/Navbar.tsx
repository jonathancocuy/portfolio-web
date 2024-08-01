import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom"
import { Home } from "../components/home/home"

import "./navbar-style.scss"

export const Navbar = () => {
    return (
        <Router>
            <Link to="/" className="">Inicio</Link>
            <Routes>
                <Route path="/" element={<Home />} />
            </Routes>
        </Router>
    )
}