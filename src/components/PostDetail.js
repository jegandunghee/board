import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPostById, getComments, updatePost } from "../API/postsAPI";
import { useNavigate } from "react-router-dom";

// 개별 게시글 상세화면 (제목, 본문, 댓글, 로그인id = 작성자 id>수정/삭제 가능)

const PostDetail = ({userID}) => {
  //url에서 id를 가져옴(개별게시글의 경로는 /id 이기 때문.) 구조분해 사용한듯? 
  const {id} = useParams();
  const navigate = useNavigate(); // 페이지 이동 훅

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);

  const [update, setUpdate] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  

  // [id] : id가 바뀌면 다시 로딩하는 Effect동작 
  // postAPI에서 getPostById(id)
  useEffect(()=>{
    const fetchData = async ()=>{
      try{
        //게시글을 불러온다.
        const postData = await getPostById(id);
        setPost(postData);

        //제목 불러오기 / 수정 시 변경내용 적용
        setTitle(postData.title ?? "")
        setContent(postData.content ?? "")

        //댓글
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
  //update state가 false : 기존 게시글 보여짐 
  // true : 수정 가능 
  // userID 가 post.user_id와 같을 경우에만 수정/삭제 버튼 보여짐
  //userID 는 APP.js에서 props로 전달받기위해 보낸 값. 
  const handleUpdate = async() => {
    try {
      // updatePost는 postAPI에서 불러옴. id, title, content의 값을 호출함
      // 호출 성공 : 화면의 state 종료. 수정모드 종료 
      // 호출 실패 : 에러 문구 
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