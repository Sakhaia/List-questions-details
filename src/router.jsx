import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./components/loyaut/Layout";
import Main from './pages/main/Main'
import  QuestionDetailPage  from "./pages/questionDetail/QuestionDetailPage";

export const router = createBrowserRouter([
    {path: '/', element: <Layout/>, children: [
        {path: '/', element: <Main/>},
        {path: '/question/:id', element: <QuestionDetailPage/>}
    ] } 
])