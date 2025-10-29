import React from 'react';
import SideBar from './SideBar';
import Header from './Header';
import Main from './Main';
import './Style.css';

function Layout() {
  return (
    <div className="container">
      <SideBar />
      <div className="main-area">
        <Header />
        <Main />
        <footer>
          <button type="submit">삭제</button>
        </footer>
      </div>
    </div>
  );
}

export default Layout;
