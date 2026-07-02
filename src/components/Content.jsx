import React, { useState } from 'react'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const Content = () => {


 let [items,setItems]=useState([
        {id:1,label:'HTML & CSS',checked:true},
        {id:2,label:'JS',checked:true},
        {id:3,label:'ReactJS',checked:false}]);

 let [newItems,setNewItems]=useState("");

 let[isEditing,setIsEditing]=useState(false);

 let[currentElementID,setCurrentElementID]=useState(null);




        function handlechange(id){
           let newListItems= items.map((item)=>{
return item.id===id ? {...item,checked:!item.checked} : item;

           })
           setItems(newListItems);
        }


        let handleupdate=(id)=>{
            setIsEditing(true);
            setCurrentElementID(id);

            let currentElement=items.find((item)=>item.id===id);
            setNewItems(currentElement.label);  

        }



        let handleDelete=(id)=>{

            let newItems=items.filter((item)=>item.id!==id).map((item,index)=>({...item,id:index+1}));
            setItems(newItems);



                }

                let handleAddorSave=()=>{
                    if(isEditing){
                        let newListItems=items.map((item)=>{
                            return item.id===currentElementID ? {...item,label:newItems} : item;
                        })
                        setItems(newListItems);
                        setIsEditing(false);
                        setNewItems("");
                    }

                        else
                            { setItems([...items,{id:items.length+1,label:newItems,checked:false}]);
                    setNewItems(""); }
                          
                }


  return (
  <main>



<div style={{display:"flex"}}>
    <input type="text" placeholder="Enter acitivities" value={newItems} onChange={(e)=>{
setNewItems(e.target.value)
}}></input >
<button  onClick={handleAddorSave  }   >{isEditing ? "Save" : "Add"} </button>
</div>

<ul>
    {
        items.map((item)=>{

            return(<li key={item.id}>

<input type="checkbox"
  checked={item.checked} 
   onChange={()=>handlechange(item.id)} />
    <label>{item.label}</label>
<FaEdit role="button" tabIndex={0}   onClick={()=>{handleupdate(item.id)}}     style={{ marginLeft: "10px", cursor: "pointer" }}/>
<MdDelete role="button" tabIndex={0}  onClick={()=>handleDelete(item.id)}  style={{ marginLeft: "10px", cursor: "pointer" }}/>
            </li>
            )
        })
    }
</ul>


  </main>
  )
}

export default Content