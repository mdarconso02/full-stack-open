import ReactDOM from 'react-dom/client'

import App from './App'

//renderizza il suo contenuto nell'elemento div, definito nel file index.html, avente il valore id 'root'.
ReactDOM.createRoot(document.getElementById('root')).render(<App />)
//DOPO CHE REACT ESEGUE IL RENDER IL DIV CON ID ROOT CONTIENTE CIO' CHE E' STATO DEFINITO IN APP 