import React from 'react';
import moshi_n from '../About/images/moshi_n.png';
import './About.css';

const About = () => {
    return (
        <div className='about'>
            <div className='container'>
                <div className='about_container'>
                    <div className='about_left_content'>
                        <div className='about_title'>
                            <h1>Модели</h1>
                            <p>Amet minim mollit non deserunt ullamco est sit aliqua <br /> dolor do amet sint. Velit officia consequat duis</p>
                        </div>
                        <div className='about_image_section'>
                            <img className='about_car_image' src={moshi_n} alt="Car Model" />
                            <div className='learn_more'>
                                <span className='learn_more_icon'>+</span>
                                <span className='learn_more_text'>Узнать больше</span>
                            </div>
                        </div>
                    </div>

                    <div className='about_aside'>
                        <h1 className='aside_title'>
                            Внедорожник
                            {/* <hr className='aside_line' /> */}
                        </h1>
                        <ul className='about_list'>
                            <li className='about_list_item'><a className='about_link' href="#">Купе</a></li>
                            <li className='about_list_item'><a className='about_link' href="#">Седаны</a></li>
                            <li className='about_list_item'><a className='about_link' href="#">Хэтчбек</a></li>
                            <li className='about_list_item'><a className='about_link' href="#">Универсалы</a></li>
                            <li className='about_list_item'><a className='about_link' href="#">Спортивный</a></li>
                            <li className='about_list_item'><a className='about_link' href="#">Микро автобусы</a></li>
                            <li className='about_list_item'><a className='about_link' href="#">Кабриолет</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;