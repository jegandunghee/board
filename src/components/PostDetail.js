import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPostById, getComments, updatePost } from "../API/postsAPI";
import { useNavigate } from "react-router-dom";


const PostDetail = ({userID}) => {
  const {id} = useParams();
  const navigate = useNavigate(); // 페이지 이동 훅

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);

  const [update, setUpdate] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  

  useEffect(()=>{
    const fetchData = async ()=>{
      try{
        //게시글을 불러온다.
        const postData = await getPostById(id);
        setPost(postData);

        //제목 불러오기 / 수정 시 변경내용 적용
        setTitle(postData.title ?? "")
        setContent(postData.content ?? "")

        const commentData = await getComments(id);
        setComments(commentData);
      } catch (error ){
        console.error(error);
      }
    }
    fetchData();  // 실행
  },[id]);

  if( !post ){
    return <div>로딩중...</div>;
  }

  //수정 버튼 클릭 시 처리
  const handleUpdate = async() => {
    try {
      const data = await updatePost({id , title, content});
      if (data) {

        const postData = await getPostById(id);
        setPost(postData);
        
        // 화면에 즉시 반영
        setPost(data);

        // 수정모드 종료
        setUpdate(false);

        // 불필요한 navigate 제거 (newPost로 보내면 흐름 깨짐)
        alert("수정 완료");
      }
    } catch (error) {
      console.log(error);
      alert(error.message);
    }
  }

  return (
    <div className="post-detail">
      {/* 게시글 제목 */}

    {
      update ? (
        <inputinput
          type="text"
          value={title}
          onChange={(e) => {
          setTitle(e.target.value);
          }}
        /> ) : (
          <h2>{post.title}</h2>
        )
    }

      <div className="post-info">
        <span>작성자 : {post.users.nickname}</span>
      </div>

      {/* 작성글 정보  */}

      {
        update ? (
        <textarea
          value={content}
          onChange={(e) => { setContent(e.target.value);}}
        />
      ) : (
        <p className="post-content">{post.content}</p>
      )
      }

      {/* 로그인한 사용자(props로 받은 userID)가 작성자(post.user_id)와 같다면 수정/삭제 가능하도록 처리하기 */}
      {
        (userID === post.user_id) && (
          <div className="btn_wrap">
            {
              update ? (
                <>
                  <button onClick={handleUpdate}>수정</button>
                  <button onClick={() => {
                      // 취소 시 원래 값 복구
                      setTitle(post.title ?? "");
                      setContent(post.content ?? "");
                      setUpdate(false);
                    }}
                  >
                    취소
                  </button>
                  </>
                  ) : (
                  <>
                  <button onClick={() => {setUpdate(true);}}> 수정</button>

                  <button>삭제</button>
                  </>
            )}
          </div>

        )}
      <h3>댓글</h3>
      {
        comments.length > 0 && (
          <ul>
            {
              comments.map((item) => {
                return(
                  <li key={item.id}>
                    <p>{item.content}</p>
                    <p>{item.users.nickname}</p>
                  </li>
                )
              })
            }
          </ul>
        ) 
      }
    </div>
  )
}

export default PostDetail