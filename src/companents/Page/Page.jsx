import React from 'react'
import one from '../Page/images/one.png'
import two from '../Page/images/two.png'
import three from '../Page/images/three.png'
import './Page.css'
const Page = () => {
  return (
    <div className='page'>
         <div className='container'>
              <div className='page_container'>
                <h1>Новости</h1>
                <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
                    <div className='page_list'>
                        <div>
                             <img src={one} alt="" />
                             <h1>Title</h1>   <span>22 Май 2022</span>
                             <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
                        </div>
                        <div>
                            <img src={two} alt="" />
                            <h1>Title</h1>  <span>22 Май 2022</span>
                            <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
                        </div>
                        <div>
                            <img src={three} alt="" />
                            <h1>Title</h1>  <span>22 Май 2022</span>
                            <p>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.</p>
                        </div>
                    </div>
              </div>
         </div>
    </div>
  )
}

export default Page