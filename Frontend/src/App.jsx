import './App.css'
import Header from './Header'
import Body from './Body'
function App({user}) {
  return(
    <>
    <h1>hello:{user.name}</h1>
    <h2>your marks:{user.marks}</h2>
    <Header/>
    <Body/>
    </>
    
  )
}

export default App
