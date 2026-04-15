import React from 'react'
import './BoardHeader.css'
import searchIcon from '../../assets/searchIcon.svg'
const BoardHeader = () => {
    return (
        <header className="board-header">
            <div className="board-header__search">
                <img
                    src={searchIcon}
                    alt="Search Icon"
                    className='bh_search_icon'
                />

                <input
                    type="text"
                    placeholder="Search Items"
                    className='bh_search_input'
                />
            </div>

            <button className="board-header__button">New Item</button>
        </header>
    );
};

export default BoardHeader