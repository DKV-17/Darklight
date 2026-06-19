function Studentdetails(props){
return(
    <div>
<h3>Student Name : {props.name}</h3>
<p>Age : {props.age}</p>
<p>City : {props.city}</p>
<p>Email:{props.email}</p>
</div>
);
}
export default Studentdetails;