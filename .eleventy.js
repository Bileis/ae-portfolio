const WORKS_GLOB = "src/works/*.md";
const byDateDesc = (a, b) => new Date(b.data.date) - new Date(a.data.date);

module.exports = function (eleventyConfig) {
  // 复制静态资源到输出目录
  eleventyConfig.addPassthroughCopy("src/assets/css");
  eleventyConfig.addPassthroughCopy("src/assets/js");
  eleventyConfig.addPassthroughCopy("src/assets/works");

  // 作品集合 (基于 works/ 目录中的 md 文件)
  eleventyConfig.addCollection("works", function (collectionApi) {
    return collectionApi.getFilteredByGlob(WORKS_GLOB).sort(byDateDesc);
  });

  // 精选作品集合
  eleventyConfig.addCollection("featured", function (collectionApi) {
    return collectionApi.getFilteredByGlob(WORKS_GLOB)
      .filter(item => item.data.featured)
      .sort(byDateDesc);
  });

  // 全部分类列表 (从作品中提取)
  eleventyConfig.addCollection("categories", function (collectionApi) {
    const works = collectionApi.getFilteredByGlob(WORKS_GLOB);
    const cats = new Set(works.map(w => w.data.category).filter(Boolean));
    return Array.from(cats);
  });

  // 日期格式化过滤器
  eleventyConfig.addFilter("dateString", function (date) {
    if (!date) return "";
    var d = new Date(date);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    return y + "-" + m;
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
