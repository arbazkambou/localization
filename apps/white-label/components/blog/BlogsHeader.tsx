import BlogSearch from "@/components/blog/BlogSearch";
import stars from "@/assets/svgs/5Star.svg";
import greenstar from "@/assets/svgs/greenStar.svg";
import Image from "next/image";

function BlogsHeader() {
  return (
    <section className="bg-primary-lightest">
      <div className="container grid place-items-center gap-y-[2.5rem] px-[1rem] py-[3.5rem]">
        <div className="flex w-full  flex-col items-center gap-[1.5rem] text-center">
          <p className="flex items-center justify-center gap-4 text-xs">
            <span className="font-700">Excellent</span>
            <span>
              <span className="font-700">4.8</span> out of 5
            </span>
            <span className="flex items-center gap-1 font-700">
              <Image
                src={greenstar}
                alt="Trustpilot Rating"
                height={14}
                width={13}
                sizes="auto"
              />
              Trustpilot
            </span>
          </p>

          <div className="flex items-center justify-center gap-4">
            <div className="relative h-[21.5px] w-[120px]">
              <Image src={stars} alt="5 stars rating" fill sizes="auto" />
            </div>
            <p className="text-body-sm font-700">500,000+ Downloads</p>
          </div>

          {/* Heading */}
          <h1 className="font-montserrat text-[28px] font-600 md:text-[48px]">
            Yaalo eSIM Blogs
          </h1>

          {/* Search */}
          <div className="flex w-full items-center justify-center">
            <div className="w-full md:max-w-[600px] ">
              <BlogSearch />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BlogsHeader;
