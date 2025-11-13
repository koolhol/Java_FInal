import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";

import MovieSelect from "./pages/MovieSelect";
import DateSelect from "./pages/DateSelect";
import TimeSelect from "./pages/TimeSelect";
import PeopleSelect from "./pages/PeopleSelect";
import SeatSelect from "./pages/SeatSelect";
import Done from "./pages/Done";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 로그인/회원가입 */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 메인 홈 */}
        <Route path="/home" element={<Home />} />

        {/* 예매 흐름 */}
        <Route path="/movie" element={<MovieSelect />} />
        <Route path="/date" element={<DateSelect />} />
        <Route path="/time" element={<TimeSelect />} />
        <Route path="/people" element={<PeopleSelect />} />
        <Route path="/seat" element={<SeatSelect />} />
        <Route path="/done" element={<Done />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
