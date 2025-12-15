import { useState } from "react";
import { loginUser } from "../API/userAPI";

/* 로그인 화면 */

const UserLogin = ({onUser}) => {

  // 로그인 처리

  //사용자의 입력값을 받아 처리하는 state
  const [email, setEmail] = useState("");
  const [password , setpassword] = useState("");

  //로그인 버튼 눌리면 실행되는 함수 
  const handleLogin = async() => {
    // 1 빈 값 체크 : 유효성 검사
    if(!email || !password){
      alert("이메일이랑 비밀번호를 다시 입력해주세요 ");
      return;
    }


    //userAPI 호출 성공 시 App.js에서 전달받은 props인 onUser에 userData값(사용자가 입력한 email, password)을 보내줌
    //App.js에서는 전달 받은 값을 loginUser state값에 저장함. (실질적인 로그인 성공)
    try{
      console.log(email, password);
      //API호출
      const userData = await loginUser({email, password})
      //성공시
      onUser(userData);
    }catch(error){
      alert(error.message);
    }
  }


  return (
    <div className="user_login">
      <input 
        type="email"
        placeholder="이메일 입력"
        value={email}
        onChange={(e) => {setEmail(e.target.value)}}/>
      <input 
        type="password"
        placeholder="비밀번호 입력"
        value={password}
        onChange={(e) => {setpassword(e.target.value)}}/>
      
      {/* 로그인 버튼을 누르면 handleLogin 함수가 실행됨. */}
      <button onClick={handleLogin}>로그인</button>
    </div>
  )
}

export default UserLogin