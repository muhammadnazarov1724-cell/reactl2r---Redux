import React from 'react'
import { useDispatch } from 'react-redux'
import { addUser } from '../store/Redux'

export default function Dialog({open, setOpen}: any) {

    let dispatch = useDispatch()

    const addNewUser = (e: any) => {
        e.preventDefault()
        let adUser = {
           name: e.target.name.value,
           age: e.target.age.value,
           status: e.target.status.value === 'true',
           id: Date.now()
        }
        dispatch(addUser(adUser));
        setOpen(false);
        e.target.reset()
    }
    
  return (
    <dialog open={open}>
      <form onSubmit={(e) => addNewUser(e)}>
        <input type="text" placeholder="Name..." name="name" required />
        <input type="number" placeholder="Age..." name="age" required />
        <select name="status">
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>
        <button type="submit">Add User</button>
        <button type="button" onClick={()=> setOpen(!open)}>
          Cancel
        </button>
      </form>
    </dialog>
  )
}
