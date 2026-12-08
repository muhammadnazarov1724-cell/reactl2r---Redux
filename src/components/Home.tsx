import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../store/store'
import { deleteUser } from '../store/Redux'
import Dialog from './Dialog'
import Edit from './Edit'

export default function Home() {

    let {data} = useSelector((store: RootState) => store.dataList)
    let dispatch = useDispatch()

    let [open, setOpen] = useState(false)
    let [editOpen, setEditOpen] = useState<any>(false)


  return (
    <>
    <button onClick={()=> setOpen(true)}>Add User</button>
    <div>
        {data.map((user) => {
            return <div key={user.id}>
                <h2>{user.name}</h2>
                <h3>{user.age}</h3>
                <p>{user.status ? 'Active' : 'Inactive'}</p>
                <button onClick={()=> dispatch(deleteUser(user.id))}>Delete</button>
                <button onClick={()=> setEditOpen(user)}>Edit</button>
            </div>
        })}
    </div>

    <Dialog open={open} setOpen={setOpen}/>
    <Edit open={editOpen} setOpen={setEditOpen} user={editOpen}/> 

    </>
  )
}
