import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style/common.css';
import './style/reset.css';
import App from './App.jsx';
import { QuestionProvider } from './context/QuestionsContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QuestionProvider>
      <App />
      </QuestionProvider>    
  </StrictMode>,
)
