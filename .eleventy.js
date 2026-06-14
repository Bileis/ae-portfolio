module.exports = function (eleventyConfig) {
  // 复制静态资源到输出目录
  eleventyConfig.addPassthroughCopy("src/assets/css");
  eleventyConfig.addPassthroughCopy("src/assets/js");
  eleventyConfig.addPassthroughCopy("src/assets/works");

  // 作品集合 (基于 works/ 目录中的 md 文件)
  eleventyConfig.addCollection("works", function (collectionApi) {
    return collectionApi.getFilteredByGlob("src/works/*.md")
      .sort((a, b) => new Date(b.data.date) - new Date(a.data.date));
  });

  // 精选作品集合
  eleventyConfig.addCollection("featured", function (collectionApi) {
    return collectionApi.getFilteredByGlob("src/works/*.md")
      .filter(item => item.data.featured)
      .sort((a, b) => new Date(b.data.date) - new Date(a.data.date));
  });

  // 全部分类列表 (从作品中提取)
  eleventyConfig.addCollection("categories", function (collectionApi) {
    const works = collectionApi.getFilteredByGlob("src/works/*.md");
    const cats = new Set(works.map(w => w.data.category).filter(Boolean));
    return ["全部", ...Array.from(cats)];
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
