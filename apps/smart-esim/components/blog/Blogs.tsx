import { getBlogs } from "@workspace/core/services/blog/blogs.services";
import {
  BlogParams,
  BlogSearchParams,
} from "@workspace/core/types/services/blog/Blogs";
import BlogCard from "./BlogCard";
import { BlogPagination } from "./BlogPagination";
import { getTranslations } from "next-intl/server";

interface PropsType {
  searchParams: BlogSearchParams;
  params?: BlogParams;
}

async function Blogs({ searchParams, params }: PropsType) {
  const blogsInputs = await searchParams;
  const t = await getTranslations("BlogPage");

  let categorySlug;

  if (params) {
    const { category } = await params;
    categorySlug = category;
  }

  const response = await getBlogs({
    ...blogsInputs,
    category_slug: categorySlug,
  });

  return (
    <>
      <section className="container mt-16 grid gap-x-[6.5rem] gap-y-[5rem] xl:grid-cols-3">
        {response.blogs.length > 0 ? (
          response.blogs.map((item, index) => (
            <BlogCard blog={item} key={index} />
          ))
        ) : (
          <p className="col-span-full flex items-center justify-center rounded-md bg-muted p-5 font-semibold text-foreground-light">
            {t("hero.noBlogs")}
          </p>
        )}
      </section>
      <section className="container mt-16">
        <BlogPagination blogMeta={response.meta} />
      </section>
    </>
  );
}
export default Blogs;
