import React from 'react';

const ContentToolbar = ({ onAdd, onEdit, onDelete, onPrint }) => {
    return (
        <div className="content-toolbar">
            <div className="left-buttons">
                <button className="fake-btn">바코드 인쇄</button>
                <button className="fake-btn">엑셀 가져오기</button>
                <button className="fake-btn">엑셀 내보내기</button>
            </div>
            <div className="right-buttons">
                <button onClick={onAdd} className="action-btn add">＋ 추가</button>
                <button onClick={onEdit} className="action-btn edit">✏️ 수정</button>
                <button onClick={onDelete} className="action-btn delete">🗑️ 삭제</button>
                <button onClick={onPrint} className="action-btn">인쇄</button>
            </div>
        </div>
    );
};

export default ContentToolbar;
