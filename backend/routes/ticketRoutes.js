const express = require('express');
const Ticket=require('../modules/Tickets')
const { title } = require('node:process');
const router=express.Router();
//create ticket
router.post('/',async(req,res)=>{
    try{
        const ticket=new Ticket(req.body);
        await ticket.save();
        res.status(201).json(ticket);
    }catch(err){
        res.status(400).json({error:err.message})
    }
});
//get all tickets
router.get('/',async(req,res)=>{
    const ticket = await Ticket.find();
    res.json(ticket)
})
//Update Ticket
router.put('/:id',async(req,res)=>{
    try{
        const updated=await Ticket.findByIdAndUpdate(req.params.id,req.body,{new:true});
        res.json(updated);
    }catch(err){
        res.status(400).json({error:err.message});

    }

});
//delete a ticket
router.delete('/:id',async(req,res)=>{
    try{
        await Ticket.findByIdAndDelete(req.params.id);
        res.json('Deleted')
        
    }
    catch(err){
        res.status(400).json({error:err.message});
    }
})
module.exports=router;