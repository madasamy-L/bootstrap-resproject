import { Link } from "react-router-dom";

export default function Nav() {
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">Navbar</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <Link className="nav-link active" aria-current="page" to='/'>Home</Link>
                               
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="#" to='/abo'>About</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="#" to='/ser'>Service</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="#" to='/por'>Portfolio</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="#" to='/team'>Team</Link>
                            </li>
                             <li className="nav-item">
                                <Link className="nav-link" href="#" to='/blog'>Blog</Link>
                            </li>
                             <li className="nav-item">
                                <Link className="nav-link" href="#" to='/con'>Contact</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}