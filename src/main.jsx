import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './useEffect.jsx'
import UseRef from './useRef.jsx'
import Memo from './Memo.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    // <App />
    // <UseRef />
    <Memo />
  // </StrictMode>,
)
