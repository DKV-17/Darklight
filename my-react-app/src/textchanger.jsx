import {useState} from "react";
function Textchanger(){

const[message , newmessage]=useState("Hello World");

const Changemessage =() => {
    newmessage("Welcome to React");
};

return(
<div>
    <h2>{message}</h2>
    <button onClick={Changemessage}>Change message</button>

</div>

);

}
export default Textchanger;