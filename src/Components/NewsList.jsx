import React, { useEffect, useState } from "react";
import "./NewsList.css";
import { useTranslation } from "react-i18next";

const NewsList = () => {
  const { t } = useTranslation();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch(
          `https://newsdata.io/api/1/latest?apikey=pub_70906f6f59db4ab5af39c3fc6d3c2227&language=en`
        );
        const data = await response.json();
        if (data.results) {
          setArticles(data.results);
        }
      } catch (err) {
        setError("Failed to load news.");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) return <p>{t("loading") || "Loading..."}</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1 className="latest-news-title">{t("latestNews")}</h1>

      <ul className="news-container">
        {articles.map((item, index) => (
          <li key={index} className="card-style">
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="card-link"
            >
              {item.image_url && (
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="news-image"
                />
              )}
              <h2 className="font-semibold">{item.title}</h2>
              <p className="text-sm">{item.description}</p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NewsList;
