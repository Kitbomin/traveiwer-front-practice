import React from "react";
import './Style.css';

function Header() {
  return (
    <header className='header'>
      <h1>Notification</h1>
      <div className="search-box">
        <input
          type="text"
          id="search"
          name="search"
          placeholder="검색어를 입력하세요"
        />
        <button>검색</button>
      </div>
    </header>
  );
}

export default Header;
