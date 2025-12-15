import { supabase } from "./supabaseClient";

/**
 * 전체 게시글 가져오기
 * 타이틀, 작성자, 작성일 조인해서 가져오기 
 *
  SELECT p.*, u.nickname
  FROM posts p
  JOIN users u ON u.id = p.user_id
  ORDER BY p.create_at ASC;
 */
export const getPosts = async ()=>{
  //api호출 성공 시 값을 저장할 data와 실패 시 실패문구 반환될 error 변수 선언 
  const {data,error} = await supabase
    .from('posts')
    .select('*,users(nickname)')
    .order('create_at');
  if( error ){
    throw new Error('게시글 가져오기 오류');
  }
  return data;
}

//한 개의 게시글 가져오기
//게시글의 id를 가져오기
/*
SELECT p.*, u.nickname
FROM posts p
JOIN users u ON u.id = p.user_id
WHERE p.id = :id LIMIT 1;
*/
export const getPostById = async (id)=>{
  // posts : 상세내용
  const {data,error} = await supabase

  // SELECT * , users(nickname) FROM posts
  // WHERE id(작성자아이디) = id(접속아이디)
    .from('posts')
    .select(`*, users(nickname)`)
    .eq('id',id)
    .single();

  if( error ){
    throw new Error('id별 게시글 가져오기 오류');
  }
  return data;
} 


// 게시글에 작성된 댓글 가져오기
/*
SELECT c.*, u.nickname FROM comments c
JOIN users u ON u.id = c.user_id
WHERE c.post_id = :postID
ORDER BY c.create_at DESC;
*/
export const getComments = async (postID)=>{
  const {data,error} = await supabase
    .from('comments')
    .select('*, users(nickname)')
    .eq('post_id', postID)
    .order('create_at',{ascending:false});
  if( error ){
    throw new Error('comments 데이터 가져오기 오류');
  }
  return data;
}

//게시글 등록하기
/* 
INSERT INTO posts (title, content, user_id)
VALUES (:title, :content, :userID)
RETURNING *;
*/
export const creatPost = async ({title, content, userID}) => {
  const {data, error} = await supabase
  .from ('posts')
  .insert([{
    title : title,
    content : content,
    user_id : userID
  }])
  .select();

  if(error){
    throw new Error('새 글 작성시 insert 에러')
  }
  return data;
}


//게시글 수정하기
/*
UPDATE posts
SET title = :title, content = :content, update_at = NOW()
WHERE id = :id
RETURNING *;
*/
export const updatePost = async ({id, title, content}) => {
  const { data, error} = await supabase
  .from('posts')
  .update(
    { title,
      content,
      update_at : new Date().toISOString(),
    }
  )
  .eq('id', id)
  .select()
  .single();

  if(error){
    throw new Error('수정 시 update 에러 발생')
  }
  return data;

}