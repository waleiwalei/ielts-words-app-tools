const fs = require('fs');

// 读取单词数据
const words = JSON.parse(fs.readFileSync('./words.json', 'utf-8'));

// 章节拆分配置
const chapterConfig = {
  chapter1: { name: '自然地理', sections: 3, wordsPerSection: 80 },
  chapter2: { name: '植物研究', sections: 2, wordsPerSection: 65 },
  chapter3: { name: '动物保护', sections: 2, wordsPerSection: 84 },
  chapter4: { name: '太空探索', sections: 1, wordsPerSection: 75 },
  chapter5: { name: '学校教育', sections: 5, wordsPerSection: 80 },
  chapter6: { name: '科技发明', sections: 2, wordsPerSection: 61 },
  chapter7: { name: '文化历史', sections: 1, wordsPerSection: 79 },
  chapter8: { name: '语言演化', sections: 1, wordsPerSection: 68 },
  chapter9: { name: '娱乐运动', sections: 2, wordsPerSection: 88 },
  chapter10: { name: '物品材料', sections: 2, wordsPerSection: 76 },
  chapter11: { name: '时尚潮流', sections: 2, wordsPerSection: 57 },
  chapter12: { name: '饮食健康', sections: 2, wordsPerSection: 86 },
  chapter13: { name: '建筑场所', sections: 2, wordsPerSection: 67 },
  chapter14: { name: '交通旅行', sections: 2, wordsPerSection: 67 },
  chapter15: { name: '国家政府', sections: 2, wordsPerSection: 75 },
  chapter16: { name: '社会经济', sections: 2, wordsPerSection: 86 },
  chapter17: { name: '法律法规', sections: 2, wordsPerSection: 59 },
  chapter18: { name: '沙场争锋', sections: 3, wordsPerSection: 71 },
  chapter19: { name: '社会角色', sections: 2, wordsPerSection: 61 },
  chapter20: { name: '行为动作', sections: 3, wordsPerSection: 89 },
  chapter21: { name: '身心健康', sections: 5, wordsPerSection: 83 },
  chapter22: { name: '时间日期', sections: 1, wordsPerSection: 52 },
};

// 按小节拆分单词
const sections = [];
let sectionIndex = 1;

Object.keys(chapterConfig).forEach((chapterKey) => {
  const config = chapterConfig[chapterKey];
  const chapterWords = words[chapterKey] || [];
  const chapterNum = parseInt(chapterKey.replace('chapter', ''));
  
  for (let i = 0; i < config.sections; i++) {
    const start = i * config.wordsPerSection;
    const end = i === config.sections - 1 
      ? chapterWords.length 
      : (i + 1) * config.wordsPerSection;
    
    const sectionWords = chapterWords.slice(start, end);
    
    sections.push({
      globalIndex: sectionIndex,
      chapter: chapterNum,
      section: i + 1,
      chapterName: config.name,
      words: sectionWords,
    });
    
    sectionIndex++;
  }
});

// 输出拆分后的数据
fs.writeFileSync('./sections.json', JSON.stringify(sections, null, 2), 'utf-8');

console.log(`总共生成 ${sections.length} 个小节`);
sections.forEach(s => {
  console.log(`Section ${s.chapter}.${s.section} (${s.chapterName}): ${s.words.length} 个单词`);
});


