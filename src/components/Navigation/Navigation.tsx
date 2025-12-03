import { NavLink } from 'react-router'
import { TbHome } from 'react-icons/tb'
import { PiFolderPlusLight, PiNotEquals } from 'react-icons/pi'
import './Navigation.css' // => Code 02


const Navigation = () => {


    return (<>
        <div className="navigation_02">

            <div className="nav-content_02">

                <NavLink to={"/"} className={link => link.isActive ? "active-link_02" : ""} >
                    <div className="link_02 ">

                        <div className="icon">
                            <TbHome size={28} />
                        </div>
                    </div>
                </NavLink>

                <NavLink to={"/add-new-project"} className={link => link.isActive ? "active-link_02" : ""} >
                    <div className="link_02">

                        <div className="icon">
                            <PiFolderPlusLight size={28} />
                        </div>
                    </div>
                </NavLink>

                
                <NavLink to={"/todo-list/3"} className={link => link.isActive ? "active-link_02" : ""} hidden>
                    <div className="link_02">

                        <div className="icon">
                            <PiNotEquals size={28} />
                        </div>
                    </div>
                </NavLink>


            </div>

        </div>

    </>)
}
export default Navigation