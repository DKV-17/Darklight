function Userprofile(props){
    return (
        <div>
            <h2>User Name : {props.username}</h2>
            <p> City : {props.city}</p>
            <p>Profession : {props.profession}</p>
        </div>
    );

}export default Userprofile;