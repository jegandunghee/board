import { useState } from "react";
import UserLogin from "./components/UserLogin";
import Posts from "./components/Posts";

const App = () => {
  //로그인 시 사용자 정보 처리 state
  const [loginUser, setLoginUser] = useState(null);
  //로그인 후 게시글 state
  const [post, SetPost] = useState([]);

  //사용자 정보 받아오기 처리 함수
  const handleUserInfo = (user) => {
    setLoginUser(user);
  };

  const handlePostInfo = (postData) => {
    SetPost(postData);
  };

  return (
    <div id="app">
      {loginUser ? (
        <>
          <p>{loginUser.nickname}님 환영합니다</p>
          {/* 로그인 성공 시 게시글 화면 보여주기 */}
          <Posts onPost={handlePostInfo} posts={post} />
        </>
      ) : (
        <UserLogin onUser={handleUserInfo} />
      )}
    </div>
  );
};

export default App;
