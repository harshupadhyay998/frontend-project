import { useState } from "react";
export default function First(){
    return(
        <>
        {/*fragment tag*/}
        <h1>My First Component</h1>
        </>
    )
}
export function First1(){
    return(
        <>
        <h1>this is my second component</h1>
        </>
    ) 
}
export  function StateComponent(){
    let [count,setCount]=useState(0);
    console.log(count)
    //console.log(setCount)
    function increase(){
        setCount(count+1)
    }
    function decrease(){
        setCount(count-1)
    }
    function reset(){
        setCount(0);
    }
    return(
        <>
        <h1>State Component</h1>
        <div>
            <button onClick={increase}>+</button>
            <h2>{count}</h2>
            <button onClick={decrease}>-</button>
            <button onClick={reset}>reset</button>
        </div>
        </>
    )
}
export function ConditionalRendering(){
    const[Status,setStatus]=useState(true);
    console.log(Status)
    return(
        <>
        <div>
            <button onClick={()=>{setStatus(!Status)}}>
                {
                       (Status) ? "hide text": "Show text"
                }
            </button>
            {Status && <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, harum itaque ducimus voluptatum ad obcaecati ratione neque saepe ullam, perferendis sapiente consectetur dicta voluptas quaerat aperiam. Assumenda odit dolorem deserunt obcaecati inventore accusamus, officia eum doloremque laboriosam natus tempora ullam in sint hic, placeat nobis architecto minima nostrum nam. Aliquid aperiam error eum asperiores odit, sequi architecto ad. Error, ea non deleniti dicta recusandae, eum quaerat earum vero quo iusto dolore corrupti veniam asperiores consequatur excepturi ut ad at nobis, minus illum fuga architecto? Provident, tempora in quisquam similique, earum voluptatem architecto dolorem tenetur neque, sunt maiores dicta fugit voluptates.
            </p>}
        </div>
    </>
    )
}