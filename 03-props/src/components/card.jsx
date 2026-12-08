const Card = (props) => {
    return (
        <div className = "card">
            <img src="/icon.jpg" alt="Profile" />
            <h1>{props.user}</h1>
            <p>I am {props.age} a software engineer focusing on web development and user experience.</p>
            <button>Follow</button>
        </div>
    )
}
export default Card;