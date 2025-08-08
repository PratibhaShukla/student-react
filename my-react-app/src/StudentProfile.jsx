 import React, {fragment} from "react";


function StudentProfile({name, age,course,hobbies,imgUrl}){

const isAdult = age>= 18;
const newYear = new Date().getFullYear();

const detailStudents = {
    color : isAdult ? "green" : "red",
  
}

    return(
    <fragment>
        <img src={imgUrl} alt="Students Profiles" width= "150" height="150" border="5px"/>
        <h2>{name}</h2>
        <p> Age: {age}</ p>
        <p> Course: {course}</p>

     <p style={detailStudents}>{isAdult ? "Adult": "Minor"}</p>

     <p>new Year:{newYear}</p>

     <h4>Hobbies</h4>
     


    
    
    
    
    </fragment>)
}

export default StudentProfile;