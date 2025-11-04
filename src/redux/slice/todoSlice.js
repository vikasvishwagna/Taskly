import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  // { id:1, text:"complete Jobportal app", completed: false },
  // { id:2, text:"clear accio final placement mock", completed: false }
]

const todoSlice = createSlice({
  name: "Todo",
  initialState,
  reducers:{

    addTodos: (currentState, action)=>{
      currentState.push({ id: Date.now(), text: action.payload, completed: false})
    },

    deleteTodo: (currentState, action)=>{
      return currentState.filter((todo)=>todo.id  !== action.payload)
    },

    toggleTodo : (currentState, action)=>{
      const todoObj = currentState.find((obj)=>obj.id === action.payload);
      if(todoObj){
        todoObj.completed = !todoObj.completed
      }
    }
  }
})

export const { addTodos, deleteTodo, toggleTodo } = todoSlice.actions;
export default todoSlice.reducer; 