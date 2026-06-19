import { Outlet } from "react-router-dom"
import Footer from "../footer/Footer"
import Header from "../header/Header"
import './Layout.css'


const Layout = () => {
  /* 
  const Layout = () => {
  const location = useLocation();
  
  // Определяем класс для контейнера в зависимости от пути
  const getPageClass = () => {
    if (location.pathname === '/') return 'page-content page-content--home';
    if (location.pathname.startsWith('/question/')) return 'page-content page-content--detail';
    return 'page-content';
  }; */
  return (
    <>
      <Header/>
      <div className="container page-layout">
        <Outlet/>
      </div>
      <Footer/>
    </>
  )
}

export {Layout}
