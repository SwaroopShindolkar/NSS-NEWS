import React from "react";
import "./NewsList.css";
import newsData from "./news.json";

const NewsList = () => {
  const articles = newsData.results || []; // assuming your JSON has a "results" array

  return (
    <div>
      <h1 className="latest-news-title">Latest News</h1>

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
