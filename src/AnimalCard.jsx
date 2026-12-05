{/* Create a function called AnimalCard that accept props as a parameter
    Return:
    an h1 displaying the title
    a p displaying the description
    an img displaying the imageUrl
*/}

function AnimalCard(props) {
    return (
        <>
        <h1>{props.title}</h1>
        <p>{props.description}</p>
        <im src={props.imageUrl} />
        </>
    );
}
export default AnimalCard;
