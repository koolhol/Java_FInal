// src/components/ContentToolbar.jsx
import React from 'react';

// 이 컴포넌트는 대부분 가짜 버튼을 표시합니다.
// 나중에 onAdd, onDelete 등에 실제 함수를 연결할 수 있습니다.
const ContentToolbar = ({ onAdd, onEdit, onDelete, onPrint }) => {
    return (
        <div className="content-toolbar">
            <div className="left-buttons">
                <button className="fake-btn">바코드 인쇄</button>
                <button className="fake-btn">엑셀 가져오기</button>
                <button className="fake-btn">엑셀 내보내기</button>
            </div>
            <div className="right-buttons">
                {/* 이 버튼들은 클릭 이벤트를 받을 수 있게 props로 열어둡니다. */}
                <button onClick={onAdd} className="action-btn add">
                    ＋ 추가
                </button>
                <button onClick={onEdit} className="action-btn edit">
                    ✏️ 수정
                </button>
                <button onClick={onDelete} className="action-btn delete">
                    🗑️ 삭제
                </button>
                <button onClick={onPrint} className="action-btn">
                    인쇄
                </button>
            </div>
        </div>
    );
};

export default ContentToolbar;