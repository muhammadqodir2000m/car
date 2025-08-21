import React from 'react';
import './Desc.css';
import { FaMapMarkerAlt, FaClock, FaPhoneAlt, FaYoutube, FaInstagram, FaTelegramPlane } from 'react-icons/fa';

const Desc = () => {
  return (
    <div className='desc'>
      <div className='container'>
        <div className='desc_container'>
          {/* Chap qism: Bog'lanish formasi */}
          <div className='desc_form_section'>
            <h1>Связаться с нами</h1>
            <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
            <form className='contact_form'>
              <div className='form_group'>
                <label htmlFor="name">Ваше имя</label>
                <input type="text" id="name" />
              </div>
              <div className='form_group'>
                <label htmlFor="phone">+998 | Введите номер телефона</label>
                <input type="tel" id="phone" />
              </div>
              <div className='form_group'>
                <label htmlFor="message">Сообщения</label>
                <textarea id="message" rows="4"></textarea>
              </div>
              <button type="submit" className='submit_btn'>Отправить</button>
            </form>
          </div>

          {/* O'ng qism: Kompaniya ma'lumotlari */}
          <div className='desc_info_section'>
            <div className='info_card'>
              <div className='info_item'>
                <div className='icon_wrapper'>
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h3>Наш адрес</h3>
                  <p>Сергелийский район, ТКАД. Ориентир: Мост Сергели</p>
                </div>
              </div>
              <div className='info_item'>
                <div className='icon_wrapper'>
                  <FaClock />
                </div>
                <div>
                  <h3>Рабочий график:</h3>
                  <p>ПН - ПТ: с 09:00 до 20:00</p>
                  <p>СБ - ВС: с 10:00 до 20:00</p>
                </div>
              </div>
              <div className='info_item'>
                <div className='icon_wrapper'>
                  <FaPhoneAlt />
                </div>
                <div>
                  <h3>Отдел продаж:</h3>
                  <p>+998 93 335 40 18</p>
                  <p>+998 93 335 40 18</p>
                </div>
              </div>
            </div>
            <div className='social_icons'>
              <a href="#"><FaYoutube /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaTelegramPlane /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Desc;