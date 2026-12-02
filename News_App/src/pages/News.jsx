import Loader from "../components/Loader";
import Wrapper from "../components/Wrapper";
import { useNewsContext } from "../context/NewsContext";
import Card from "./Card";
import { useEffect } from "react";

function News() {
  const { news, setNews, fetchNews, loading } = useNewsContext();

  // load data on initial render
  useEffect(() => {
    (async () => {
      const data = await fetchNews();
      setNews(data.articles);
    })();
  }, []);

  if (loading) return <Loader />;
    
  return (
    <>
      <Wrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-4">
          {news.map((newsDetails, index) => {
            if (!newsDetails.urlToImage) return null;
            return <Card key={index} details={newsDetails} />;
          })}
        </div>
      </Wrapper>
    </>
  );
}

export default News;
