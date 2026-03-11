import React from "react"
import '../App.css'
import Btn from './btn.jsx'
import img  from './images/kisspng-competitor-analysis-market-research-marketing-quan-5b102810d85456 1.png'
import img2 from './images/rocket 1.png'
import img3 from './images/Group 774.png'
import img4 from './images/Vector (4).png'
import img5 from './images/Ellipse 527 (1).png'
import img6 from './images/Vector.png'
import img7 from './images/Vector (1).png'
import img8 from './images/Group 840.png'
import img9 from './images/Group 811.png'
import Column from './Column.jsx'
function App() {
  let cards = [
      {
        num : "1",
        text : "Тенденции и тренды современного мира"
      },
      {
        num : "2",
        text : "Стартап подход к созданию международного IT продукта"
      },
      {
        num : "3",
        text : "Бизнес моделирование и поиск Product Market Fit"
      }
      ,
      {
        num : "4",
        text : "Определение рынка, поиск и исследование Целевой аудитори"
      },
      {
        num : "5",
        text : "Что такое MVP и почему это важно"
      }
  ]

  return (
    <>
      <section className="firstSect">
        <div className="dzdak ">
            <div className="p-[13px] flex justify-center gap-[200px] items-center">
              <h1 className="text-[24px] text-white font-bold">INNOMA <span className="text-[#61B5E4]">.VC</span></h1>
              <div className="textes text-[17px] text-white font-bold flex gap-[15px]">
                <p>Кто мы?</p>
                <p>Услуги</p>
                <p>Акселератор</p>
                <p>Новости</p>
              </div>
              <Btn text="Войти"/>
              
            </div>

            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <br />
            <div className="dzd bigtext  ml-[100px] relative z-10">
              <h1 className="moshnu text-[35px] text-white font-bold p-[3px]">ЗАПУСТИТЕ<br />
              <span className="bg-[#07AF91] ">ТЕХНОЛОГИЧЕСКИЙ IT-БИЗНЕС</span><br /> НА МЕЖДУНАРОДНЫХ РЫНКАХ</h1>
              
              <h1 className="text-white text-[23px] mt-[10px]">Открыт набор заявок на акселератор</h1>
              <br />
              <button className="p-[10px] rounded-[10px] font-bold text-white text-[18px] bg-linear-to-r from-[#016CA8] to-[#61B5E4]">Подать заявку</button>
            </div>
        </div>

      </section>



      <section className="pl-[270px] pr-[270px] pt-[100px]">
        <h1 className="text-[40px] text-[#61B5E4] font-bold">Наши Услуги</h1>
        <br />
        <br />
        <br />
        <br />
        <div className="flex gap-[0px] items-center">
          <div className="">
            <h1 className="text-[20px] text-[#61B5E4] font-bold">Наши исследования</h1>
            
            <p className="text-[16px] text-gray-700 mt-[25px]">
              Одним из наших ключевых направлений является анализ <br /> технологических трендов на международных рынках. <br />
Мы проводим анализ на основе публичных исследований  <br />McKinsey, BCG, PWC, Deloitte, Accenture, BCG, EY,  Crunchbase, <br /> Dealroom, F6S, PitchBook а также агрегируем и анализируем <br /> данные из открытых международных источников патенты, <br /> медиа, научные публикации



            </p>
            <br />
            <Btn text="Узнать Подробнее"/>
          </div>
          <img src={img} alt="" />

        </div>
      </section>
      <br />
      <br />
      <br />
      <br /><br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <section className="pl-[270px] pr-[270px]">
        
        <div className="flex gap-[150px] items-center">
          <img src={img2} alt="" />
          <div className="">
            <h1 className="text-[20px] text-[#61B5E4] font-bold">Наши исследования</h1>
            
            <p className="text-[16px] text-gray-700 mt-[25px]">
              Одним из наших ключевых направлений является анализ <br /> технологических трендов на международных рынках. <br />
Мы проводим анализ на основе публичных исследований  <br />McKinsey, BCG, PWC, Deloitte, Accenture, BCG, EY,  Crunchbase, <br /> Dealroom, F6S, PitchBook а также агрегируем и анализируем <br /> данные из открытых международных источников патенты, <br /> медиа, научные публикации



            </p>
            <br />
            <Btn text="Узнать Подробнее"/>
          </div>
          

        </div>
      </section>




      <br />
      <br />
      <br />
      <br /><br /><br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />

      <section className="pl-[270px] pr-[270px]">
        <h1 className="text-[35px] text-[#61B5E4] font-bold">Для кого мы?</h1>
        <br />
        

        <div className="cards flex justify-center gap-[40px]">
          <div className="card p-[15px] shadow  shadow-gray-600  flex flex-col items-center gap-[15px] rounded-[10px]">
            <h1 className="text-[45px] text-[#61B5E4] font-bold">01</h1>
            <div className="texted">
              <h1 className="text-[19px]">IT проект на стадии идеи</h1>
              <p className="text-[16px] text-gray-500">
                Для стартапов, которые планируют <br /> привлечь международные инвестиции, <br /> протестировать спрос и запустить  <br />продукт
              </p>
            </div>
          </div>
          <div className="card p-[15px] shadow  shadow-gray-600  flex flex-col items-center gap-[15px] rounded-[10px]">
            <h1 className="text-[45px] text-[#61B5E4] font-bold">02</h1>
            <div className="texted">
              <h1 className="text-[19px]">IT проект на стадии идеи</h1>
              <p className="text-[16px] text-gray-500">
                Для стартапов, которые планируют <br /> привлечь международные инвестиции, <br /> протестировать спрос и запустить  <br />продукт
              </p>
            </div>
          </div>
          <div className="card p-[15px] shadow  shadow-gray-600  flex flex-col items-center gap-[15px] rounded-[10px]">
            <h1 className="text-[45px] text-[#61B5E4] font-bold">03</h1>
            <div className="texted">
              <h1 className="text-[19px]">IT проект на стадии идеи</h1>
              <p className="text-[16px] text-gray-500">
                Для стартапов, которые планируют <br /> привлечь международные инвестиции, <br /> протестировать спрос и запустить  <br />продукт
              </p>
            </div>
          </div>
        </div>
        
      
      </section>




      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />

      <section className="p-[100px] classak flex justify-center ">
        <div className="oned flex flex-col items-center gap-[16px] text-center">
          <h1 className="text-[50px] bg-[#07AF91] text-white font-bold">Научитесь исследовать иностранные рынки  <br />
и откройте новые возможности для своего бизнеса</h1>
<br />
          <h1 className="text-[22px] text-white font-bold">Наша команда поможет вам изучить рынки Ближнего Востока, Азии, Латинской Америки и Африки</h1>

          <br />
          <button className="p-[20px] rounded-[10px] font-bold text-white text-[18px] bg-linear-to-r from-[#016CA8] to-[#61B5E4]">Получить констультацию</button>
        </div>
      </section>


      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <section className="pt-[100px] pl-[270px] pl-[270px]">
        <h1 className="text-[#1178B2] text-[30px] font-bold">С какими рынками мы работаем?</h1>
        <br />
        <br />
        <br />
        <div className="dived flex w-[1200px]">
          <div className="side p-[15px] rounded-l-[10px] text-white bg-[#88BBD8] text-[18px] font-bold">
              Ближний восток
          </div>
          <div className="side p-[15px]  text-[#484848] bg-[#EEF1F4] text-[18px] font-bold border-r border-r-[]">
              Азия
          </div>
          <div className="side p-[15px]  text-[#484848] bg-[#EEF1F4] text-[18px] font-bold border-r border-r-[]">
              Лат. Америка
          </div>
          <div className="side p-[15px]  text-[#484848] bg-[#EEF1F4] text-[18px] font-bold border-r border-r-[]">
              Европа
          </div>
          <div className="side p-[15px]  text-[#484848] bg-[#EEF1F4] text-[18px] font-bold border-r border-r-[]">
              Юпитер
          </div>
          <div className="side p-[15px]  text-[#484848] bg-[#EEF1F4] rounded-r-[10px] text-[18px] font-bold border-r ">
              Ближний восток
          </div>

        </div>


          <br />
          <br />
          <br />
          <br />
          <br />
        <div className="flexak flex items-center gap-[50px]">
          <div className="leftside relative z-10">
            <h1 className="text-[45px] font-bold ">ЧЕМ ИНТЕРЕСЕН <br /> <span className="text-[#07AF91]">РЫНОК MENA:</span></h1>

            <br />
            <p className="text-[19px] text-gray-400">ОАЭ, Саудовская Аравия, <br />
Израиль, Оман, Бахрейн, Катар, 
<br />
Тунис, Йемен, Египет, Алжир</p>
<br />
<br />
  
            <button className="p-[20px] rounded-[10px] font-bold text-white text-[18px] bg-linear-to-r from-[#016CA8] to-[#61B5E4]">Войти на рынок</button>

              <br />
              <br />
              <div className="fatime flex gap-[10px] items-center">
                  <img src={img5} alt="" />
                  <div className="dived">
                    <h1>Фатима</h1>
                  <p className="mt-[8px] text-[#727272]">Менеджер по MENA</p>
                  </div>
              </div>
          </div>
          <img src={img3} alt=""  className="z-10"/>
          <img src={img4} alt=""  className="absolute "/>
        </div>
      </section>




      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <section className="pl-[270px]">
        <h1 className="text-[45px] text-[#1178B2] font-bold">Об акселераторе IT бизнеса</h1>
        <br />
        <p className="text-gray-400] ">Программа акселератора расчитана на 8 недель интенсивного онлайн  курса с вебинарами приглашенных  <br />экспертов по международным рынкам, разборами ваших идей и проектов </p>
        <br />
        <br />
        <div className="box flex gap-[30px]">
            <div className="card w-[320px] shadow shadow-gray-300 rounded-[10px] p-[20px] flex flex-col items-center gap-[16px]">
              <h1 className="text-[90px] bg-gradient-to-r from-[#8BD7DC] to-[#1246A9] text-transparent bg-clip-text font-extrabold m-[0px] p-[0px] h-[110px] rounded-[320px]">3</h1>
              <p className="text-[25px]">Месяца обучения</p>
            </div>
            <div className="card w-[320px] shadow shadow-gray-300 rounded-[10px] p-[20px] flex flex-col items-center gap-[16px]">
              <img src={img6} alt="" />
              <p className="text-[25px] mt-[37px]">Приглашенные эксперты</p>
            </div>
            <div className="card w-[320px] shadow shadow-gray-300 rounded-[10px] p-[20px] flex flex-col items-center gap-[16px]">
              <img src={img7} alt="" />
              <p className="text-[25px] mt-[37px]">Персональный мененеджер</p>
            </div>
        </div>

      </section>

      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <div className="div flex justify-center">
        <img src={img8} alt="" />
      </div>
      
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />


      <section className="pl-[160px]">
        <h1 className="text-[#1178B2] text-[30px] font-bold">С какими рынками мы работаем?</h1>

        
        <br />
        <br />
        <br />
        <div className="box flex flex-col w-[100%] gap-[20px]">
          {cards.map((e, ind) => {
            return (
              <Column
                key={ind}
                num={e.num}
                text={e.text}
              />
            )
          })}
        </div>
        <br />
        <br />
        
        <button className="p-[20px] rounded-[10px] font-bold text-white text-[18px] bg-linear-to-r from-[#016CA8] to-[#61B5E4]">Получить полную программу</button>
      </section>
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      

      <section className="p-[100px] pl-[270px] sect flex gap-[100px] items-center">
        <div className="dived">
          <h1 className="text-white text-[35px] font-bold">Попадите на радары <br /> инвесторов и партнеров</h1>
        <br />
        
        <p className="text-white text-[18px] font-semibold">В результате прохождения обучения мы создадим  <br />профили вашей компании на всех международных <br /> скаутинговых площадках</p>
        <br />
        
        <Btn text="Записаться в акселератор"/>
        </div>
        <img src={img9} alt="" />
      </section>



      
      
    </>
  )
}

export default App
