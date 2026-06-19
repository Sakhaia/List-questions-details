import './Header.css';
import logo from './../../img/header/logo.svg';
import text from './../../img/header/logo-text.svg';
import arrow from './../../img/header/Arrow Down.svg';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Header() {
    const navigate = useNavigate();
    const menuItem = [
        { name: 'База вопросов', link: '#!' },
        { name: 'Тренажёр', link: '#!' },
        { name: 'Материалы', link: '#!' },
        { name: 'Навыки (hh)', link: '#!' },
    ]
    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [isPrepOpen, setIsPrepOpen] = useState(false);
    return (
        <header className="header">
            <div className="container">
                <div className="header__row">
                    <div className="header__group">
                        <div className="header__logo" onClick={() => navigate('/')}>
                            <img className='header__logo-icon' src={logo} alt="img logo" />
                            <img className='header__logo-text' src={text} alt=" text logo-yeahub" />
                        </div>
                        <nav className="header__menu">
                            <ul>
                                {menuItem.map(menu => (
                                    <li key={menu.name}><a href={menu.link}>{menu.name}</a></li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    {/* Кнопка - Подготовка */}
                    <div className="header__preparation-wrapper">
                        <button className="header__preparation" type='button' onClick={() => setIsPrepOpen(!isPrepOpen)}>
                        <span className="header__preparation-text">Подготовка</span>
                        <img src={arrow} alt="" className="header__preparation-arrow"/>
                        </button>

                        <nav className={`header__tablet-menu ${isPrepOpen ? 'open' : ''}`}>
                            <ul>
                                {menuItem.map(menu => (
                                    <li key={menu.name}><a href={menu.link}>{menu.name}</a></li>
                                ))}
                            </ul>
                        </nav>
                    </div>

                    {/* Бургер */}
                    <button className="header__burger" type='button' onClick={() => setIsAuthOpen(!isAuthOpen)}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <div className={`header__auth header__tablet-auth ${isAuthOpen ? 'open' : ''}`}>
                        <button type='button' className='header__btn header__btn-login'>Вход</button>
                        <button type='button' className='header__btn header__btn-register'>Регистрация</button>
                    </div>
                </div>
            </div>
        </header>
    )
}