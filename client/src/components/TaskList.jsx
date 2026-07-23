import { useState } from "react";


function TaskList({ tasks, deleteTask, editTask }) {


const [editId, setEditId] = useState(null);

const [newTitle, setNewTitle] = useState("");



const startEdit = (task) => {

    setEditId(task.id);

    setNewTitle(task.title);

};



return (

<div>


<h2>Task List</h2>



{

tasks.map((task)=>(


<div key={task.id}>


{

editId === task.id ?


(

<>

<input

value={newTitle}

onChange={(e)=>setNewTitle(e.target.value)}

/>


<button

onClick={()=>{

editTask(task.id,newTitle);

setEditId(null);

}}

>

Save

</button>


</>


)


:


(

<>

<p>{task.title}</p>


<button

onClick={()=>startEdit(task)}

>

Edit

</button>



<button

onClick={()=>deleteTask(task.id)}

>

Delete

</button>


</>


)


}


</div>


))


}



</div>

);


}


export default TaskList;