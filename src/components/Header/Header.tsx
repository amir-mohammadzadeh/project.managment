import { BsPlus } from 'react-icons/bs'
import { Link } from 'react-router-dom'
import './Header.css' // => Code 01
import { ThemeSwitchButton } from '../ThemeSwitchButton/ThemeSwitchButton'

interface Prop {
    className?: string | ""
}

const Header = ({ className }: Prop) => {

    return (<>
        <header className={`header_01 ${className || ""}`}>
            <div className="content_01">
                <h1 className="m-0">
                    Project Managment
                </h1>

                <div className="buttons_01">

                    <Link to={'/add-new-project'}>
                        <div className="btn add-btn_01">
                            <span className="icon icon-center">
                                <BsPlus size={20} />
                            </span>
                            Project
                        </div>
                    </Link>
                    <hr />

                    <ThemeSwitchButton />
                </div>
            </div>
        </header>
    </>)
}
export default Header