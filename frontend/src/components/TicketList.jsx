import './TicketForm.css';
import { useState } from 'react';
import axios from 'axios';
import './TicketList.css'
function TicketForm(){
    const [form,setForm] = useState({
        title:'',
        description:'',
        priority:'',
        createdby:''
    });
    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value})
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            await axios.post('http://localhost:5000/api/tickets',form)
            alert('Ticket created')
            setForm({
                title:'',
                description:'',
                priority:'',
                createdby:''
            })
        }catch(error){
            alert('Error creating ticket')
            console.log(console.error());
        }
    }
    return(
        <div>
            <form onSubmit={handleSubmit}>
            <h1>Ticket Form</h1>
            <table>
                <tr>
                    <td>Title :</td>
                    <td><input type="text" 
                    name='title' 
                    id='title' 
                    value={form.title} 
                    onChange={handleChange}/></td>
                </tr>
                <tr>
                    <td>Discription :</td>
                    <td><textarea cols="20" rows="5" 
                    name='description' 
                    id='description' 
                    value={form.description} 
                    onChange={handleChange}></textarea></td>
                </tr>
                <tr>
                    <td>Priority :</td>
                    <td><select name='priority' id='priority' value={form.priority} onChange={handleChange}>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
            </select></td>
                </tr>
                <tr>
                    <td>Created by :</td>
                    <td><input type="text" name='createdby' id='createdby' value={form.createdby} onChange={handleChange}></input></td>
                </tr>
                <tr>
                    <td colSpan='2'><button type="submit">SUBMIT</button></td>
                    
                </tr>
            </table>
        </form>
        </div>
    )
}

export default TicketForm;