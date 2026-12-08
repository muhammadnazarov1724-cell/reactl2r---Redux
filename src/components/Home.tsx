import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../store/store'
import { Button } from '@mui/material'
import { deleteUser } from '../store/Redux'
import Dialog from './Dialog'
import Edit from './Edit'

export default function Home() {

    let {data} = useSelector((store:RootState) => store.dataList)
    let dispatch = useDispatch()

    let [open, setOpen] = useState(false)
    let [editOpen, setEditOpen] = useState<any>(false)

  return (
    <>
    <Button variant='contained' onClick={()=> setOpen(true)}>Add User</Button>
    <div style={{display: 'flex', justifyContent: 'center', gap: '30px'}}>
        {data.map((user) => {
            return <div key={user.id}>
                <img style={{width: '200px', height: '200px', borderRadius: '50%'}} src={user.img} alt="" />
                <h2>{user.name}</h2>
                <h3>{user.age}</h3>
                <p>{user.status ? 'Active' : 'Inactive'}</p>
                <Button onClick={()=> dispatch(deleteUser(user.id))}>Delete</Button>
                <Button onClick={()=> setEditOpen(user)}>Edit</Button>
            </div>
        })}
    </div>

    <Dialog open={open} setOpen={setOpen}/>
    <Edit open={editOpen} setOpen={setEditOpen} user={editOpen}/>

    </>
  )
}

