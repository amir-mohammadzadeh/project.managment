import { BsPlus } from 'react-icons/bs'
import { Link } from 'react-router-dom'
import './Header.css' // => Code 01

const Header = () => {

    const themSwitch = () => {
        const theme = document.documentElement.getAttribute("them")
        theme == "dark" ?
            document.documentElement.setAttribute("them", "light") :
            document.documentElement.setAttribute("them", "dark");
    }

    return (<>
        <header className="header_01">
            <div className="content_01">
                <h1 className="m-0">
                    Project Managment
                </h1>

                <div className="buttons_01">

                    <div className="btn" onClick={themSwitch}>
                        T
                    </div>

                    <hr />


                    <Link to={'/a'}>
                        <div className="btn add-btn_01">
                            <span className="icon icon-center">
                                <BsPlus size={20} />
                            </span>
                            Project
                        </div>
                    </Link>

                </div>
            </div>
        </header>
    </>)
}
export default Header