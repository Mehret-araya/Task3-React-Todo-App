import { useState } from "react";

import TaskForm from "./components/TaskForm";

import TaskList from "./components/TaskList";


function App() {


const [tasks, setTasks] = useState([]);



const addTask = (title) => {


    const newTask = {

        id: Date.now(),

        title:title

    };


    setTasks([...tasks,newTask]);


};



// Delete Task

const deleteTask = (id) => {


    setTasks(

        tasks.filter(

            task => task.id !== id

        )

    );


};



// Edit Task

const editTask = (id, newTitle) => {


    setTasks(

        tasks.map(task =>

            task.id === id

            ? {...task, title:newTitle}

            : task

        )

    );


};



return (

<div>


<h1>React Todo App</h1>


<TaskForm addTask={addTask}/>



<TaskList

tasks={tasks}

deleteTask={deleteTask}

editTask={editTask}

/>


</div>

);


}


export default App;