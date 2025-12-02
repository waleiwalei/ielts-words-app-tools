const fs = require('fs');

// 读取 HTML 文件
const html = fs.readFileSync('./words.html', 'utf-8');

// 匹配所有章节
const chapterRegex = /<h5><a id="Chapter(\d+)__\d+"><\/a>Chapter-\d+\s+(.+?)<\/h5>\s*<div class="table-box"><table>.*?<tbody>(.*?)<\/tbody><\/table>/gs;

const result = {};

let match;
while ((match = chapterRegex.exec(html)) !== null) {
  const chapterNum = match[1];
  const chapterName = match[2].trim();
  const tableContent = match[3];
  
  // 匹配表格中的每一行
  const rowRegex = /<tr><td>(.+?)<\/td><td>(.+?)<\/td><\/tr>/g;
  const words = [];
  
  let rowMatch;
  while ((rowMatch = rowRegex.exec(tableContent)) !== null) {
    const english = rowMatch[1].trim();
    // 提取中文解释（去掉词性标注前的部分，只保留中文）
    let chinese = rowMatch[2].trim();
    // 移除 HTML 实体
    chinese = chinese.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    
    words.push({
      english,
      chinese
    });
  }
  
  const key = `chapter${chapterNum}`;
  result[key] = words;
  
  console.log(`${key} (${chapterName}): ${words.length} 个单词`);
}

// 输出 JSON 文件
fs.writeFileSync('./words.json', JSON.stringify(result, null, 2), 'utf-8');

console.log('\n总共解析了', Object.keys(result).length, '个章节');
console.log('结果已保存到 words.json');

