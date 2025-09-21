import './App.css'
import Head from './components/header'
import But from './components/buttons'
import { Provid } from './store/store'
function App() {
  return <Provid>
  <div className='App'>
  <Head/>
  <But/>
  </div>
  </Provid>

}

export default App
