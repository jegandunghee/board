import { loginUser } from "../API/userAPI";
const UserLogin = ({onUser}) => {

  // 로그인 처리
  const handleLogin = async() => {
    const email = 'aaa@test.com';
    const password = '1111';

    try{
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
      <button onClick={handleLogin}>로그인</button>
    </div>
  )
}

export default UserLogin