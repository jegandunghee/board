import { useState } from "react";
import { loginUser } from "../API/userAPI";

const UserLogin = ({onUser}) => {

  // 로그인 처리
  const [email, setEmail] = useState("");
  const [password , setpassword] = useState("");

  const handleLogin = async() => {
    // 1 빈 값 체크 
    if(!email || !password){
      alert("이메일이랑 비밀번호를 다시 입력해주세요 ");
      return;
    }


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
      
      <button onClick={handleLogin}>로그인</button>
    </div>
  )
}

export default UserLogin