import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import store from './store/store.js'
import { Provider } from 'react-redux'
import NewsFeed from './components/News.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Provider store={store}>
     <NewsFeed />
    </Provider>
  )
}

export default App
