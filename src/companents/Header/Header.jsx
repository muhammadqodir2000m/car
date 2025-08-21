import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <div className='header_wrapper'>
      <div className='container'>
        <div className='header_content'>
          {/* Matn va tugma markazda bo'ladi */}
          <div className='header_text'>
            <h1 className='header_title'>
              <span>
                Современные <br /> электрокары из китая
              </span>
            </h1>
            <a href='#' className='header_button'>
              Подробнее
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;