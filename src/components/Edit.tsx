import { DialogActions, DialogContent, DialogTitle, Drawer } from '@mui/material'
import React from 'react'
import { useDispatch } from 'react-redux'
import { editUser } from '../store/Redux'

export default function Edit({open, setOpen, user}: any) {

    let dispatch = useDispatch()

    const edUser = (e: any) => {
        e.preventDefault()
        let update = {
            id: user.id,
            name: e.target.name.value,
            age: e.target.age.value,
            status: e.target.status.value,
            img: e.target.img.value,
        }
        dispatch(editUser(update))
        setOpen(false)
        e.target.reset()
    }

  return (
    <Drawer open={open} anchor='left'>
        <DialogTitle style={{color: 'black'}}>
            Add User
        </DialogTitle>

        <DialogContent>
            <form onSubmit={(e) => edUser(e)}>
                <input type="text" name="name" defaultValue={user.name} placeholder='Name...' />
                <input type="number" name="age" defaultValue={user.age} placeholder='Age...' />
                <input type="text" name="img" defaultValue={user.img} placeholder='URL...' />
                <select name="status">
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                </select>
                <DialogActions>
                    <button type='submit'>Add</button>
                    <button onClick={()=> setOpen(false)}>Close</button>
                </DialogActions>
            </form>
        </DialogContent>
    </Drawer>
  )
}
