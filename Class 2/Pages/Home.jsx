import { useState } from "react"

export default function Home(){
    let[status,setStatus]=useState(false)
    return(
     <>
    <h1>StayFinder</h1>
    <h2>
        Here you will find all the hotels
        according toyour convenience.
    </h2>
    <div>
        <input type="text" placeholder="Enter Your Location"/>
        <div>
            <label htmlFor="">Check In Date</label>
            <input type="date" />
        </div>
        <div>
            <label htmlFor="">Check Out Date</label>
            <input type="date" /> 
        </div>
        
    </div>
    </>

    )
}