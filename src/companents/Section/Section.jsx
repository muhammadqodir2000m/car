import React from 'react';
import "./Section.css";
import { FaShieldAlt, FaHeadset, FaWallet, FaShippingFast } from 'react-icons/fa';

const Section = () => {
  return (
    <div className='section'>
        <div className='container'>
            <div className='section_container'>
                <h1>Наши преимущества</h1>
                <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
                <div className='section_grid'>
                    <div className='section_card'>
                        <FaShieldAlt className='card_icon'/>
                        <h3>Гарантия качества</h3>
                        <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</p>
                        <button className='card_btn'>Подробнее</button>
                    </div>
                    <div className='section_card'>
                        <FaHeadset className='card_icon'/>
                        <h3>Круглосуточная поддержка</h3>
                        <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</p>
                        <button className='card_btn'>Подробнее</button>
                    </div>
                    <div className='section_card'>
                        <FaWallet className='card_icon'/>
                        <h3>Гибкая система оплаты</h3>
                        <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</p>
                        <button className='card_btn'>Подробнее</button>
                    </div>
                    <div className='section_card'>
                        <FaShippingFast className='card_icon'/>
                        <h3>Быстрая доставка</h3>
                        <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.</p>
                        <button className='card_btn'>Подробнее</button>
                    </div>
                </div>
                {/* Asosiy tugma qoldi, bu ham muhim */}
                <button className='learn_more_btn'>Узнать больше</button>
            </div>
        </div>
    </div>
  );
};

export default Section;