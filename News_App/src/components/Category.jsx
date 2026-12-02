import Wrapper from "./Wrapper";
import { useNewsContext } from "../context/NewsContext";
function Category() {
  const { setNews, fetchNews } = useNewsContext();
  const categories = [
    "Sports",
    "Technology",
    "Business",
    "Health",
    "Entertainment",
    "Science",
    "General",
  ];
  const handleClick = async (e) => {
    const cat = e.target.value;
    const data = await fetchNews(`/everything?q=${cat}`);
    setNews(data.articles);
  };
  return (
    <Wrapper>
      <div className="flex gap-2 flex-wrap justify-center my-4">
        {categories.map((category) => (
          <button
            onClick={handleClick}
            key={category}
            value={category}
            className="btn btn-primary"
          >
            {category}
          </button>
        ))}
      </div>
    </Wrapper>
  );
}

export default Category;
