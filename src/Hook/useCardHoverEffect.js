import { useRef } from "react"

const useCardHoverEffect = () => {
    const bounds = useRef(null)
    const element = useRef(null)

    const onMouseEnter = (e) => {
        bounds.current = e.currentTarget.getBoundingClientRect();
    };

    const onMouseMove = (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        const leftX = mouseX - bounds.current.x;
        const topY = mouseY - bounds.current.y;
        const center = {
            x: leftX - bounds.current.width / 2,
            y: topY - bounds.current.height / 2
        }
        const distance = Math.sqrt(center.x ** 2 + center.y ** 2);
            
        element.current.style.transform = `
            scale3d(1.05, 1.05, 1.05)
            rotate3d(
              ${center.y / 100},
              ${-center.x / 100},
              0,
              ${Math.log(distance) * 2}deg)`;

    };

    const onMouseLeave = (e) => {
        element.current.style.transform = '';
    };

    return { onMouseEnter, onMouseMove, onMouseLeave, element }
}
export default useCardHoverEffect