import React, { useState } from 'react';
import './Navbar.css';
import logo from '../Navbar/images/logo.png';
import uzbFlag from '../Navbar/images/uzbFlag.jpg';
import rusFlag from '../Navbar/images/rusFlag.jpg';

const translations = {
  uzb: {
    models: 'Modellar',
    blog: 'Blog',
    about: 'Biz haqimizda',
    service: 'Xizmatlar',
    contact: "Biz bilan bog'lanish",
    lang: "O'zb",
  },
  rus: {
    models: 'Модели',
    blog: 'Блог',
    about: 'О нас',
    service: 'Сервис',
    contact: 'Связаться с нами',
    lang: 'Рус',
  },
};

const Navbar = () => {
  const [language, setLanguage] = useState('uzb');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = translations[language];

  return (
    <nav className='navbar'>
      <div className='container'>
        <div className='navbar_container'>

          
          <div className='navbar_left'>
            {/* Logo o'chirildi */}
            {/* <div className='navbar_logo_wrapper'>
              <img src={logo} alt="Logo" className='logo_image' />
            </div> */}
            <ul className='navbar_list desktop_only'>
              <li><a href="#" className="navbar_link">{t.models}</a></li>
              <li><a href="#" className="navbar_link">{t.blog}</a></li>
              <li><a href="#" className="navbar_link">{t.about}</a></li>
              <li><a href="#" className="navbar_link">{t.service}</a></li>
            </ul>
          </div>

          {/* Markaziy logo (kattaroq) */}
          <div className='navbar_center'>
            <img src={logo} alt="Main Logo" className='main_logo' />
            <h3 className='logo_text'>HABIB</h3>
          </div>

          {/* O'ng qism */}
          <div className='navbar_actions'>
            <div className="language_switcher" onClick={() => setLanguage(language === 'uzb' ? 'rus' : 'uzb')}>
              <img src={language === 'uzb' ? uzbFlag : rusFlag} alt="Flag" className='lang_flag' />
              <span>{t.lang}</span>
              <span className="dropdown_icon">▼</span>
            </div>
            <div className="search_icon">🔍</div>
            <button className="contact_button">{t.contact}</button>
            <div className='menu_toggle' onClick={() => setIsMenuOpen(!isMenuOpen)}>
              ☰
            </div>
          </div>

        </div>

        {/* Mobil menyu */}
        {isMenuOpen && (
          <div className="mobile_menu open">
            <ul>
              <li><a href="#" className="navbar_link">{t.models}</a></li>
              <li><a href="#" className="navbar_link">{t.blog}</a></li>
              <li><a href="#" className="navbar_link">{t.about}</a></li>
              <li><a href="#" className="navbar_link">{t.service}</a></li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
