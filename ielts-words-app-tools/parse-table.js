const fs = require('fs');
const cheerio = require('cheerio');

/**
 * 解析HTML文件中所有类名为table-box的表格数据
 * @param {string} htmlContent - HTML文件内容
 * @returns {object} 格式化后的JSON数据
 */
function parseTableBoxes(htmlContent) {
  const $ = cheerio.load(htmlContent);
  const result = {};

  // 查找所有类名为table-box的元素
  $('.table-box').each((index, element) => {
    const chapterKey = `chapter${index + 1}`;
    const chapterData = [];

    // 查找table-box中的表格
    $(element).find('table').each((tableIndex, table) => {
      // 遍历表格的每一行（跳过表头）
      $(table).find('tr').each((rowIndex, row) => {
        const cells = $(row).find('td');

        // 确保有两列数据（英文和中文）
        if (cells.length >= 2) {
          const english = $(cells[0]).text().trim();
          const chinese = $(cells[1]).text().trim();

          // 只添加非空数据
          if (english && chinese) {
            chapterData.push({
              english: english,
              chinese: chinese
            });
          }
        }
      });
    });

    // 如果该章节有数据，则添加到结果中
    if (chapterData.length > 0) {
      result[chapterKey] = chapterData;
    }
  });

  return result;
}

/**
 * 从文件读取HTML并解析
 * @param {string} filePath - HTML文件路径
 * @param {string} outputPath - 输出JSON文件路径（可选）
 */
function parseHTMLFile(filePath, outputPath) {
  try {
    // 读取HTML文件
    const htmlContent = fs.readFileSync(filePath, 'utf-8');

    // 解析表格数据
    const parsedData = parseTableBoxes(htmlContent);

    // 如果指定了输出路径，保存到文件
    if (outputPath) {
      fs.writeFileSync(outputPath, JSON.stringify(parsedData, null, 2), 'utf-8');
      console.log(`数据已保存到: ${outputPath}`);
    }

    // 返回解析结果
    return parsedData;
  } catch (error) {
    console.error('解析HTML文件时出错:', error.message);
    return null;
  }
}

/**
 * 从HTML字符串直接解析
 * @param {string} htmlString - HTML字符串内容
 */
function parseHTMLString(htmlString) {
  return parseTableBoxes(htmlString);
}

// 导出函数供外部使用
module.exports = {
  parseHTMLFile,
  parseHTMLString,
  parseTableBoxes
};

// 命令行使用示例
if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('使用方法:');
    console.log('  node parse-table.js <HTML文件路径> [输出JSON文件路径]');
    console.log('\n示例:');
    console.log('  node parse-table.js input.html');
    console.log('  node parse-table.js input.html output.json');
    process.exit(1);
  }

  const inputFile = args[0];
  const outputFile = args[1] || null;

  const result = parseHTMLFile(inputFile, outputFile);

  if (result) {
    console.log('\n解析结果:');
    console.log(JSON.stringify(result, null, 2));
  }
}