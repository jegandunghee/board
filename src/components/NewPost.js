import { useState } from "react"
import {creatPost} from '../API/postsAPI'
import { useNavigate } from "react-router-dom";

/* 새로운 게시글 작성  */

const NewPost = ({userID}) => {
  // 작성자 : userID(App.js에서 props로 전달받음)

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const navigate = useNavigate(); // 페이지 이동 훅 


  //등록하기 버튼 누른 뒤 실행 동작 작성
  const handleSubmit = async() => {

    // 값이 다 입력이 되었다고 가정. 
    try {
      //postAPI에서 creatPost 호출
      //호출 성공 : navigate('/') 로 새로운 게시글 전달하고 메인페이지로 이동 
      const data = await creatPost({title, content, userID});
      if(data){
        alert('게시글이 등록되었습니다.')
        navigate('/'); //메인 목록 페이지로 이동하기
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="new_post">
      <input 
        type="text"
        placeholder="제목을 입력해주세요"
        value={title}
        onChange={(e) => {setTitle(e.target.value)}}
      />
      
      <textarea
        placeholder="내용을 입력하시죠"
        value={content}
        onChange={(e) => {setContent(e.target.value)}}
      />

      <button onClick={handleSubmit}>등록하기</button>
    </div>
  )
}

export default NewPost