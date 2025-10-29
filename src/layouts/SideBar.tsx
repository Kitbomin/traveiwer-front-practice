import React from "react";
import './Style.css';

const Img = {
  Logo: '/src/assets/imgs/image.png',
  profile: '/src/assets/imgs/프로필.png'
};

const Person = {
  name: 'ABC (ADMIN)'
};

function SideBar() {
  return (
    <aside className='sidebar'>
      <div className='logo'>
        <img src={Img.Logo} alt="사이트 로고"/>
        <div className='title'>
          <img src={Img.profile} alt="프로필"/>
          <h4>{Person.name}</h4>
        </div>
      </div>

      <nav className='menu'>
        <div className="project">
          <a href="#" className='btn'>🖥️ 프로젝트</a>
          <a href="#" className='btn'>🛎️ 테스크</a>
          <a href="#" className='btn'>👤 마이페이지</a>
          <a href="#" className='btn'>🛎️ 공지</a>
        </div>
      </nav>

      <div className='etc'>
        <button className='btn' id="settings">🚪 Settings</button>
        <a href="#" className='btn logout-btn'>🚪 로그아웃</a>
      </div>
    </aside>
  );
}

export default SideBar;
