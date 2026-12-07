import './App.css'
import { useState } from 'react'
import UsersCard from './components/UsersCard'


function App() {
const [name,setName] = useState('')
const [email,setEmail] = useState('')
const [age,setAge] = useState('')
const [users,setUsers]= useState([])



  function handleSubmit(event){
    event.preventDefault();

    setUsers([...users,{
      id: Date.now(),
      name,
     email,
     age,
    }])


  }

  return (

    <div className="App">
      <h1>Cadastro de Usuários</h1>
      
      <form onSubmit={handleSubmit}>
        <input 
          placeholder='Nome'
          type="text"
          value={name}
          onChange={event => setName(event.target.value)}
        />
        <input 
          placeholder='Email'
          type="email"
          value={email}
          onChange={event => setEmail(event.target.value)}
        />
        <input 
          placeholder='idade'
          type="number"
          value={age}
          onChange={event => setAge(event.target.value)}
        />


        <button type="submit">Cadastrar</button>
      </form>

      <div className='user-list'>
        
        {users.map((user)=>(
          <UsersCard key={user.id} user={user} />

        ))}
       
        
      </div>
    
    
    </div>
  );
}

export default App;