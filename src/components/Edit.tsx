import React from 'react'
import { useDispatch } from 'react-redux'
import { editUser } from '../store/Redux'

export default function Edit({open, setOpen, user}: any) {

    let dispatch = useDispatch()

    const edUser = (e: any) => {
        e.preventDefault()
        let update = {
            id: user.id,
            name:e.target.name.value,
            age:e.target.age.value,
            status:e.target.status.value
        }
        dispatch(editUser(update));
        setOpen(false);
        e.target.reset()
    }

  return (
    <dialog open={open}>
        <form onSubmit={edUser}>
            <input type="text" name="name" placeholder='Name...' defaultValue={user.name} required />
            <input type="number" name="age" placeholder='Age...' defaultValue={user.age} required />
             <select name="status" defaultValue={user.status}>
                <option value="true">Active</option>
                <option value="false">Inactive</option>
             </select>
            <button type='submit'>Save</button>
            <button type='button' onClick={()=> setOpen(!open)}>Close</button>
        </form>
    </dialog>  )
}
