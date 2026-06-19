import './Footer.css';
import logo from './../../img/footer/logo.svg';
import figma from './../../img/footer/Figma.svg';
import telegram from './../../img/footer/Telegram.svg';
import youtube from './../../img/footer/Youtube.svg';
import tiktok from './../../img/footer/TikTok.svg';
import github from './../../img/footer/Github.svg';

export default function Footer() {
    const socialLink = [
        { id: 'figma', icon: figma, link: '#!' },
        { id: 'telegram', icon: telegram, link: '#!' },
        { id: 'youtube', icon: youtube, link: '#!' },
        { id: 'tiktok', icon: tiktok, link: '#!' },
        { id: 'github', icon: github, link: '#!' },
    ]

    const currentYear = new Date().getFullYear();

    return (
        <footer className='footer'>
            <div className="container">
                <div className="footer__top">
                    <div className="footer__logo">
                        <img src={logo} alt="logo" />
                    </div>
                    <div className="footer__info">
                        <p className="footer__slogan">Выбери, каким будет IT завтра, вместе с нами</p>
                        <p className="footer__description">YeaHub — это полностью открытый проект,
                            призванный объединить и улучшить IT-сферу. Наш исходный код доступен для
                            просмотра на GitHub. Дизайн проекта также открыт для ознакомления в Figma.</p>
                    </div>
                </div>

                <div className="footer__bottom">
                    <div className="footer__bottom-row ">
                        <span className="footer__copyright">&copy; {currentYear} YeahHub</span>
                        <a href="/document" className="footer__link">Документы</a>
                    </div>
                    <div className="footer__bottom-row ">
                        <span className="footer__social-text">Ищите нас и в других соцсетях @yeahub_it</span>
                        <div className="footer__social-icons">
                            {socialLink.map(social => (
                                <a
                                    key={social.id}
                                    href={social.link}
                                    className="footer__social-link"
                                >
                                    <img src={social.icon} alt={`Иконка ${social.id}`} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}