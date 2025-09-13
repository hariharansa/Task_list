import React,{useReducer,useEffect} from "react";
import {FaPlus} from "react-icons/fa"
import "./TaskList.css"

interface Task{
    id:number,
    title:string,
    completed:boolean
}

interface State{
    tasks:Task[],
    editingTaskId:number | null,
    editingTitle:"",
    newTaskTitle:string
}

type Action = 
|{type:"ADD_TASK"}
|{type:"CANCEL_EDIT"}
|{type:"CLEAR_ALL"}
|{type:"DELETE_TASK";payload:{id:number}}
|{type:"TOGGLE_TASK";payload:{id:number}}
|{type:"START_EDIT";payload:{id:number}}
|{type:"SAVE_EDIT";payload:{id:number}}
|{type:"CHANGE_EDIT_TITLE";payload:{title:string}}
|{type:"LOAD_TASKS";payload:Task[]}
|{type:"CHANGE_NEW_TASK";payload:{title:string}}

const reducer = (state:State,action:Action): State => {
    switch (action.type) {
        case "ADD_TASK" : 
        if(!state.newTaskTitle.trim()) return state
        return{...state,tasks:[...state.tasks,
            {id:Date.now(),title:state.newTaskTitle,completed:false},
        ],
        newTaskTitle:"",
    }
    }
}

const TaskList:React.FC  = () => {
    const initialState: State = {
        tasks:[],
        editingTaskId:null,
        editingTitle:"",
        newTaskTitle:""
    }

    const  [state,dispatch] = useReducer(reducer, initialState);
    

    useEffect(()=>{
        localStorage.setItem("tasks",JSON.stringify(state.tasks))
    },[state.tasks]);

    useEffect(() =>{
        const saved = localStorage.getItem("tasks");
        if(saved)
            dispatch({type:"LOAD_TASKS",payload:JSON.parse(saved)})
    })

    return(
        <div className="task-container">
            <h2>My Task List</h2>
            <input value={state.newTaskTitle} placeholder="Enter Your Task" />
            <button><FaPlus/> ADD</button>
        </div>
    )
}

export default TaskList