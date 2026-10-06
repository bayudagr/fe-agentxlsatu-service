import { Link } from "react-router-dom";
import logo from "assets/image/xlsatu-logo.webp";

const Header = () => {
    return (
        <div className="container mx-auto flex h-16 items-center px-6">
            <Link
                to="/"
                className="text-xl font-bold tracking-tight"
                aria-label="Home"
            >
                <div className="flex flex-row gap-2 items-end">
                    <img src={logo} alt="Logo" className="h-8 w-auto" />
                    <span className="cl-primary-color -my-1.5 font-light">
                        Agent
                    </span>
                </div>
            </Link>
        </div>
    );
};

export default Header;
