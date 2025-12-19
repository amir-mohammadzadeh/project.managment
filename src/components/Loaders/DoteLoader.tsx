import './DoteLoader.css' // => Code 25

interface Prop {
    className?: string
}

const DoteLoader = ({ className}:Prop) => {
    return (
        <div className={`loader ${className || ""}`}></div>
    )
}
export default DoteLoader