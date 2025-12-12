import { useEffect } from "react";
import { getPosts } from "../API/postsAPI";

const Posts = ({onPost, posts }) => {
  useEffect(() => {
    const getPostsData = async () => {
      try {
        const postData = await getPosts();
        console.log("가져온 게시글:", postData);
        //성공 시 onPost에 게시글 전달하기
        onPost(postData);
      } catch (error) {
        console.log(error);
      }
    };

    getPostsData();
    //의도적으로 한번만 실행. [] 경고밑줄은 무시하기
  },[]);

  return (
    <div className="posts">
      <h2>자유게시판</h2>
      <ul>
        {posts.map((p) => (
          <li key={p.id}>
            <p>제목: {p.title}</p>
            <p>작성자: {p.users?.nickname ?? "작성자없음"}</p>
            <p>
              {/* {" "} << 공백을 위한 구문.  */}
              작성일:{" "} 
              {p.create_at
                ? new Date(p.create_at).toLocaleString()
                : "작성일없음"}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Posts;
