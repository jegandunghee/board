import { useState } from "react";
import UserLogin from "./components/UserLogin";
import Posts from "./components/Posts";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PostDetail from "./components/PostDetail";
import NewPost from "./components/NewPost";

const App = () => {
  //로그인 여부 관리하는 state 
  const [loginUser, setLoginUser] = useState(null);

  const handleUserInfo = (user) => {
    setLoginUser(user);
  };

  return (
    //로그인 x -> <UserLogin/> 
    //로그인 o -> <Routes> 목록 보여줌 
    <BrowserRouter>
      <div id="app">
        {
          !loginUser ? (
            <UserLogin onUser={handleUserInfo} />
        ) :(
          <>
            <p>{loginUser.nickname}님 환영합니다.</p>
            <Routes>
              {/* 목록 페이지 */}
              <Route path="/" element={<Posts/>} />
              {/* 상세 페이지 */}
              <Route path="/post/:id" element={<PostDetail userID={loginUser.id} />} />
              {/* 새 글 작성 페이지 */}
              {/* 로그인한 user의 id 넘겨주기 -> props 사용 */}
              <Route path="/newPost" element={<NewPost userID={loginUser.id} />} />
            </Routes>
          </>
        )}
      </div>
    </BrowserRouter>
  );
};

export default App;
