import { useEffect, useState } from "react"
import {getPosts} from '../API/postsAPI';
import { Link } from "react-router-dom";

/*로그인 성공 후 게시글 목록이 보여지는 게시판 화면*/

const Posts = () => {

  //게시글을 관리하는 state 
  const [posts,setPosts] = useState([]);

  //처음 한번만 실행(게시글 불러오기)
  useEffect(()=>{
    //전체 게시글 불러오기 함수 지정
    const getPostData = async ()=>{
      
      //postsAPI에서 getPosts정보를 불러오는데 성공하면 
      //state 값에 postData(api에서 가져온 게시글 정보)를 저장함. 
      try{
        const postData = await getPosts();
        setPosts(postData);
      } catch(error){
        console.log(error);
      }
    }
    getPostData();
  },[]);

  //게시글 시간 불러오기
  const formatDate = (dateString)=>{
    const date = new Date(dateString);
    const dateText = date.toLocaleDateString('ko-KR',{
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
    return dateText;
  }

  //게시글 style 지정
  const style = {
    display : 'flex',
    listStyle:'none',
    gap: '1rem'
  }

  return (
    <div className="posts">
      <h2>자유게시판</h2>
      <ul>
        {
          // state값을 가져와 map으로 새로운 어쩌구 생성. 
          //새로운 배열의 값을  item으로 받아오고 
          posts.map((item)=>{
            console.log(item.id);
            return (
              <li key={item.id}>
                <Link to={`/post/${item.id}`} className="post-item" style={style}>
                  <p className="post-title">{item.title}</p>
                  <p className="post-nickname">{item.users.nickname}</p>
                  <p>{formatDate(item.update_at)}</p>
                </Link>
              </li>
            )
          })
        }
      </ul>

      {/* 새 글 작성 버튼  */}
      <button><Link to = "/newPost">새 글 작성</Link></button>
    </div>
  )
}

export default Posts