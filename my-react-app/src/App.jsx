import { useState } from 'react'
import StudentProfile from './StudentProfile';


function App() {
  

  return (
    <>
     <StudentProfile

    name = "Aarav Sharma"
    age = {18}
    course = "Computer Science"
    hobbies = {["Coding", "Gaming", "Reading"]}
    imgUrl =  "https://randomuser.me/api/portraits/men/32.jpg"

     
     />

      <StudentProfile
      
     name = "Priya Verma"
    age = {17}
    course = "Human Resources"
    hobbies = {["Traveling", "Photography", "Dancing"]}
    imgUrl =  "https://randomuser.me/api/portraits/women/44.jpg" 
      
      
      
      />

      <StudentProfile
      
    name =  "Rohan Gupta"
    age =  {18}
    course =  "Mechanical Engineering"
    hobbies =  {["Cricket", "Sketching", "Music"]}
    imgUrl =  "https://randomuser.me/api/portraits/men/65.jpg"
  
      
      
      
      
      
      />
     
     
    <StudentProfile
    
     name = "Simran Kaur"
    age =  {21}
    course =  "Fashion Designing"
    hobbies = {["Painting", "Shopping", "Yoga"]}
    imgUrl =  "https://randomuser.me/api/portraits/women/75.jpg"
    
    
    />
     
     


    </>
  )
}

export default App
