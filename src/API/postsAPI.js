import { supabase } from "./supabaseClient";

/* 전체 게시글 가져오기 */
// title, 작성자, 작성일 의 정보가 필요함
export const getPosts = async () => {
  const {data, error} = await supabase
    .from('posts')
    // .select('*,users(nickname)' )
    // .order('create_at')
    .select("id, title, create_at, users(nickname)")
    .order("create_at", { ascending: false });

    if(error){
      throw new Error('게시글 가져오기 에러')
    }
    return data;
  }