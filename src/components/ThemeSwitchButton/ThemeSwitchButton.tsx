import './ThemeSwitchButton.css' // => Code 08
import { TiWeatherSunny } from 'react-icons/ti';

interface Prop {
  className?: string | null;
}

export const ThemeSwitchButton = ({ className }: Prop) => {


  const themSwitch = () => {
    const theme = document.documentElement.getAttribute("theme")
    theme == "dark" ?
      document.documentElement.setAttribute("theme", "light") :
      document.documentElement.setAttribute("theme", "dark");
  }


  return (
    <div className={`container_08 ${className || ""}`}>
      <div className="toggle_08">
        <input type="checkbox" id="themeSwitcer" hidden onChange={themSwitch} />
        <label htmlFor="themeSwitcer" className=" icon-center">
          <span className="icon">
            <TiWeatherSunny size={24} />
          </span>

        </label>
      </div>
    </div>
  )
}







const ThemeSwitchButtonA = () => {
  return (

    <div className="container">
      <div className="toggle">
        <input type="checkbox" />
        <span className="button" />
        <span className="label">☼</span>
      </div>
    </div>

  );
}


export default ThemeSwitchButtonA;
