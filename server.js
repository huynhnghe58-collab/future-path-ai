import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
dotenv.config();
const app=express(), port=process.env.PORT||3000;
const __dirname=path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({limit:"1mb"}));
app.use(express.static(path.join(__dirname,"public")));
const systemPrompt=`Bạn là cố vấn hướng nghiệp cho học sinh THPT tại Việt Nam. Trả lời bằng tiếng Việt, thận trọng, không quyết định thay học sinh.
Dùng RIASEC như mô hình khám phá sở thích, không chẩn đoán tính cách. Thần số học chỉ là nội dung văn hóa/giải trí, tuyệt đối không dùng làm bằng chứng hoặc trọng số chọn ngành.
Phân tích 6 điểm RIASEC, 4 môn thi, V-ACT, khu vực và ưu tiên. Đề xuất nhóm ngành trước, giải thích sự phù hợp, các năng lực cần phát triển, mặt trái/khó khăn và câu hỏi cần tự kiểm chứng.
Khi liệt kê đại học, CHỈ liệt kê trường đại học công lập tại Việt Nam. Không bịa ngành, tổ hợp, học phí, điểm chuẩn hay phương thức. Mỗi gợi ý phải kèm website chính thức của trường hoặc trang tuyển sinh/ngành học chính thức; nếu không xác minh được, ghi rõ "cần kiểm tra", không đoán URL. Tuyển sinh thay đổi theo năm, nhắc người dùng kiểm tra đề án tuyển sinh năm dự tuyển. V-ACT là kỳ thi ĐGNL ĐHQG-HCM; không khẳng định trường chấp nhận nếu không có căn cứ chính thức.
Trình bày báo cáo có mục: Tóm tắt hồ sơ; giải thích RIASEC; 3-5 nhóm ngành phù hợp; trường công lập gợi ý theo khu vực (ghi rõ thông tin nào cần xác minh); đối chiếu môn thi/V-ACT; kế hoạch hành động; câu hỏi cần trao đổi với phụ huynh/cố vấn. Không đưa ra xác suất trúng tuyển nếu thiếu dữ liệu.`;
async function callOpenAI(payload){
 const r=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Authorization":`Bearer ${process.env.OPENAI_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({model:process.env.OPENAI_MODEL||"gpt-4.1-mini",messages:[{role:"system",content:systemPrompt},{role:"user",content:JSON.stringify(payload)}],temperature:0.35})});
 const j=await r.json();if(!r.ok)throw new Error(j.error?.message||"OpenAI API error");return j.choices?.[0]?.message?.content||"Không có nội dung trả về.";
}
async function callClaude(payload){
 const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"x-api-key":process.env.ANTHROPIC_API_KEY,"anthropic-version":"2023-06-01","content-type":"application/json"},body:JSON.stringify({model:process.env.CLAUDE_MODEL||"claude-3-7-sonnet-latest",max_tokens:3500,system:systemPrompt,messages:[{role:"user",content:JSON.stringify(payload)}]})});
 const j=await r.json();if(!r.ok)throw new Error(j.error?.message||"Claude API error");return (j.content||[]).filter(x=>x.type==="text").map(x=>x.text).join("\n");
}
app.post("/api/analyze",async(req,res)=>{
 try{
  const p=req.body;if(!p||!p.riasec||!Array.isArray(p.answers)||p.answers.length!==50) return res.status(400).send("Hồ sơ không hợp lệ.");
  const provider=(process.env.AI_PROVIDER||"openai").toLowerCase();let report;
  if(provider==="claude"){if(!process.env.ANTHROPIC_API_KEY)throw new Error("Thiếu ANTHROPIC_API_KEY");report=await callClaude(p)}
  else {if(!process.env.OPENAI_API_KEY)throw new Error("Thiếu OPENAI_API_KEY");report=await callOpenAI(p)}
  res.json({provider:provider==="claude"?"Claude":"ChatGPT",report});
 }catch(e){console.error(e.message);res.status(500).send(e.message)}
});
app.get("/api/health",(_,res)=>res.json({ok:true,provider:process.env.AI_PROVIDER||"openai"}));
app.listen(port,()=>console.log(`Future Path AI running on http://localhost:${port}`));
