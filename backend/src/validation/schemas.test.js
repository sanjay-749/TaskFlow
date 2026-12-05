import test from 'node:test';
import assert from 'node:assert/strict';
import {registerSchema,loginSchema,taskSchema,categorySchema} from './schemas.js';

test('registration normalizes email and accepts a strong password',()=>{
  const parsed=registerSchema.parse({name:'Sanjay Raj',email:'SANJAY@example.com',password:'correct-horse-123'});
  assert.equal(parsed.email,'sanjay@example.com');
});
test('registration rejects a short password',()=>{
  assert.throws(()=>registerSchema.parse({name:'Sam',email:'sam@example.com',password:'short'}));
});
test('login rejects malformed email',()=>{
  assert.throws(()=>loginSchema.parse({email:'not-an-email',password:'anything'}));
});
test('task schema rejects an empty title and invalid priority',()=>{
  assert.throws(()=>taskSchema.parse({title:'',priority:'URGENT'}));
});
test('task schema accepts a valid task payload',()=>{
  const task=taskSchema.parse({title:'Finish project',priority:'HIGH',dueDate:'2027-01-15T12:00:00.000Z',categoryId:null});
  assert.equal(task.priority,'HIGH');
});
test('category schema validates hex colors',()=>{
  assert.throws(()=>categorySchema.parse({name:'Personal',color:'purple'}));
  assert.equal(categorySchema.parse({name:'Personal',color:'#123abc'}).color,'#123abc');
});
