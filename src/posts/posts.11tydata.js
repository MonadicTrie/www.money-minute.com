export default {
  layout: "post.njk",
  eleventyComputed: {
    permalink: (data) => {
      if (new Date(data.date) > new Date()) return false;
      const section = data.category === "Interview" ? "interviews" : "articles";
      return `/${section}/${data.page.fileSlug}/`;
    },
  },
};
