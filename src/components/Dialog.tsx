import { DialogActions, DialogContent, DialogTitle, Drawer } from '@mui/material'
import React from 'react'
import { useDispatch } from 'react-redux'
import { addUser } from '../store/Redux'

export default function Dialog({open, setOpen}: any) {

    let dispatch = useDispatch()

    const adUser = (e: any) => {
        e.preventDefault()
        let addNewUser = {
            id: Date.now(),
            name: e.target.name.value,
            age: e.target.age.value,
            status: e.target.status.value === 'true',
            img: e.target.img.value,
        }
        dispatch(addUser(addNewUser));
        setOpen(false);
        e.target.reset()
    }

  return (
    <Drawer open={open} >
        <DialogTitle style={{color: 'black'}}>
            Add User
        </DialogTitle>

        <DialogContent>
            <form onSubmit={(e) => adUser(e)}>
                <input type="text" name="name" placeholder='Name...' />
                <input type="number" name="age" placeholder='Age...' />
                <input type="text" name="img" placeholder='URL...' />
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
