// Gemma's template can expect a plain system string; Qwen's expects the
// multimodal content list. Preserve image blocks and keep all message text.
export function templateMessages(messages,{isQwen,hasImage=false}){
 return messages.map((m,i)=>{
  if(!isQwen&&m.role==="system")return {role:m.role,content:m.content};
  const media=hasImage&&i===messages.length-1;
  if(!isQwen&&!media)return {role:m.role,content:m.content};
  return {role:m.role,content:[...(media?[{type:"image"}]:[]),{type:"text",text:m.content}]};
 });
}
