import { Link } from 'react-router'
import './Navigation.css' // => Code 02
import { BiSolidHome } from 'react-icons/bi'
import type { MouseEvent } from 'react'
import { BsInfoCircle } from 'react-icons/bs'


const Navigation = () => {


    

    return (<>
        <div className="navigation_02">

            <div className="nav-content_02">

                <Link to={"/"} className="link_02" >
                    <div className="icon">
                        <BiSolidHome size={28} />
                    </div>
                </Link>

                <Link to={"/t"} className="link_02" >
                    <div className="icon">
                        <BiSolidHome size={28} />
                    </div>
                </Link>

                <Link to={"/a"} className="link_02" >
                    <div className="icon">
                        <BiSolidHome size={28} />
                    </div>
                </Link>

                <Link to={""} className="link_02" >
                    <div className="icon">
                        <BiSolidHome size={28} />
                    </div>
                </Link>

                <Link to={""} className="link_02" >
                    <div className="icon">
                        <BiSolidHome size={28} />
                    </div>
                </Link>

                <Link to={""} className="link_02" >
                    <div className="icon">
                        <BiSolidHome size={28} />
                    </div>
                </Link>

                <hr className="line_02" />

                <div className="link_02 info-btn_02">
                    <div className="icon">
                        <BsInfoCircle size={25} />
                    </div>
                </div>

            </div>

        </div>

    </>)
}
export default Navigation