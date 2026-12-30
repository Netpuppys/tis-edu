"use client";
import React, { useEffect, useState } from "react";
import Image from "@/components/common/Image";
import { useUtmParams } from "@/context/UtmContext";
import { BLOG_API_URL } from "@/lib/config";

// "Load more" button under the blog cards.
const LOAD_MORE =
  "mx-auto my-[20px] flex cursor-pointer list-none items-center justify-center rounded-[8px] border-2 border-[#b90124] bg-white px-[30px] py-[5px] text-center align-baseline font-['PF_din_Display100'] text-[27px] leading-[35px] font-extralight tracking-[0.03em] whitespace-nowrap text-black select-none touch-manipulation [transition:all_200ms] hover:bg-[#b90124] hover:text-white max-[1551px]:text-[24px] max-[769px]:text-[24px] max-[769px]:leading-[20px]";

const Blog = () => {
  const [blogs, setBlogs] = useState([]); // Initialize as an empty array
  const [page, setPage] = useState(1);
  const [allBlogsLoaded, setAllBlogsLoaded] = useState(false);
  const [loading, setLoading] = useState(true); // Set loading to true initially
  const utmParams = useUtmParams();
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(
          `${BLOG_API_URL}/post?page=${page}&per_page=18`
        );
        const data = await response.json();

        if (data.success) {
          const filteredBlogs = data.data.filter(
            (blog) => blog.category && blog.category.name === "Blogs"
          );

          if (filteredBlogs.length === 0) {
            setAllBlogsLoaded(true); // If no blogs are returned, set allBlogsLoaded to true
          } else {
            setBlogs((prevBlogs) => {
              const uniqueBlogs = filteredBlogs.filter(
                (newBlog) =>
                  !prevBlogs.some((prevBlog) => prevBlog.slug === newBlog.slug)
              );
              return [...prevBlogs, ...uniqueBlogs]; // Append only unique blogs
            });
          }
        } else {
          console.error("Failed to fetch blogs:", data.message);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false); // Set loading to false regardless of success or failure
      }
    };

    fetchBlogs();
  }, [page]);

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleLoadMore = () => {
    if (!allBlogsLoaded) {
      setPage((prevPage) => prevPage + 1); // Increment page to fetch more blogs
    }
  };

  if (loading && blogs.length === 0) {
    return (
      <div className="loader m-auto flex h-[40vh] items-center justify-center">
        <Image src="/pages/blog/loader.svg" alt="Loading..." className="h-[100px] w-[100px]" />
      </div>
    ); // Display loader if still loading and no blogs are fetched
  }

  return (
    <>
      <div className="relative mx-auto my-20 w-[65%] font-['TT_Chocolates'] max-[1401px]:my-12 max-[1401px]:w-3/4 max-[769px]:my-4 max-[769px]:w-[90%]">
        <div className="grid grid-cols-[repeat(3,minmax(250px,1fr))] gap-8 max-[769px]:grid-cols-[repeat(1,minmax(250px,1fr))] max-[769px]:gap-4">
          {blogs.map((blog) => {
            const formattedDate = formatDate(blog.created_at);

            // Check if title and rendered property exist
            const formattedTitle = blog.title
              ? blog.title.replace(/&#8217;/g, "'").replace(/&#038;/g, "&")
              : ""; // Fallback if title is not available

            return (
              <a className="text-black no-underline" href={`/${blog.slug}${utmParams}`} key={blog.slug}>
                <div>
                  <div className="cursor-pointer overflow-hidden rounded-[8px] [box-shadow:0_0_10px_rgba(0,0,0,0.1)] [transition:all_0.3s] hover:[transform:translateY(-5px)] hover:[box-shadow:0_0_20px_rgba(0,0,0,0.2)]">
                    <Image
                      width="400"
                      height="250"
                      src={blog.banner_img}
                      className="h-[200px] w-full object-cover"
                      alt="Blog Image"
                    />
                    <div className="p-[10px] font-['TT_Chocolates'] text-[27px] leading-[35px] font-extralight tracking-[0.03em] max-[1551px]:text-[24px] max-[769px]:text-[15px] max-[769px]:leading-[20px]">
                      <p className="font-['TT_Chocolates'] text-[15px] leading-[15px] font-medium max-[769px]:text-[12px] max-[769px]:leading-[10px]">{formattedDate}</p>
                      <h5 className="my-0 text-left">{formattedTitle}</h5>
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
        {allBlogsLoaded ? (
          <button className={LOAD_MORE} disabled>
            All Blogs Loaded
          </button>
        ) : (
          <button className={LOAD_MORE} onClick={handleLoadMore}>
            Load More
          </button>
        )}
      </div>
    </>
  );
};

export default Blog;

// "use client";
// import React, { useEffect, useState } from "react";
// import Image from "next/image";

// const Blog = () => {
//   const [blogs, setBlogs] = useState([]); // Initialize as an empty array
//   const [page, setPage] = useState(1);
//   const [allBlogsLoaded, setAllBlogsLoaded] = useState(false);
//   const [loading, setLoading] = useState(true); // Set loading to true initially

//   useEffect(() => {
//     const fetchBlogs = async () => {
//       try {
//         const response = await fetch(
//           `https://admin.tis.edu.in/wp-json/wp/v2/posts?page=${page}&per_page=18`
//         );

//         // Check if the response status is OK (200-299)
//         if (!response.ok) {
//           throw new Error(`HTTP error! Status: ${response.status}`);
//         }

//         const data = await response.json();

//         if (Array.isArray(data) && data.length > 0) {
//           // Assuming that the posts don't have a specific category structure in the response
//           setBlogs((prevBlogs) => {
//             const uniqueBlogs = data.filter(
//               (newBlog) =>
//                 !prevBlogs.some((prevBlog) => prevBlog.slug === newBlog.slug)
//             );
//             return [...prevBlogs, ...uniqueBlogs]; // Append only unique blogs
//           });
//         } else {
//           setAllBlogsLoaded(true); // If no blogs are returned, set allBlogsLoaded to true
//         }
//       } catch (error) {
//         console.error("Error fetching blogs:", error);
//       } finally {
//         setLoading(false); // Set loading to false regardless of success or failure
//       }
//     };

//     fetchBlogs();
//   }, [page]);

//   const formatDate = (dateString) => {
//     const options = { year: "numeric", month: "long", day: "numeric" };
//     return new Date(dateString).toLocaleDateString(undefined, options);
//   };

//   const handleLoadMore = () => {
//     if (!allBlogsLoaded) {
//       setPage((prevPage) => prevPage + 1); // Increment page to fetch more blogs
//     }
//   };

//   if (loading && blogs.length === 0) {
//     return (
//       <div className="loader">
//         <Image src={loader} alt="Loading..." />
//       </div>
//     ); // Display loader if still loading and no blogs are fetched
//   }

//   return (
//     <>
//       {loading && (
//         <div className="absolute-loader">
//           <Image src={loader} alt="Loading..." />
//         </div>
//       )}
//       <div className="blog-container">
//         <div className="card-grid">
//           {blogs.map((blog) => {
//             const formattedDate = formatDate(blog.date);
//             const formattedTitle = blog.title.rendered
//               .replace(/&#8217;/g, "'")
//               .replace(/&#038;/g, "&");
//             return (
//               <a href={`/${blog.slug}`} key={blog.slug}>
//                 <div>
//                   <div className="card-wrapper">
//                     <Image
//                       width="400"
//                       height="250"
//                       src={blog?.yoast_head_json?.og_image?.[0]?.url}
//                       className="cardImage"
//                       alt="Blog Image"
//                     />
//                     <div className="card-text">
//                       <p>{formattedDate}</p>
//                       <h5>{formattedTitle}</h5>
//                     </div>
//                   </div>
//                 </div>
//               </a>
//             );
//           })}
//         </div>
//         {allBlogsLoaded ? (
//           <button className="load-more" disabled>
//             All Blogs Loaded
//           </button>
//         ) : (
//           <button className="load-more" onClick={handleLoadMore}>
//             Load More
//           </button>
//         )}
//       </div>
//     </>
//   );
// };

// export default Blog;
