import { articles, articleImage } from "../blog/articles";

export default function BlogPreview({ full = false }: { full?: boolean }) {
  return (
    <section className="site-section blog-list" aria-labelledby="blog-list-heading">
      <div className="blog-heading">
        <div><h2 id="blog-list-heading">{full ? "مقالات ودلائل المساج" : "من مدونة هوم سبا"}</h2><p>تعرف على أنواع الجلسات وكيفية اختيار وتجهيز حجزك في الرياض.</p></div>
        {!full && <a href="/blog" className="secondary-button">جميع المقالات <span aria-hidden="true">←</span></a>}
      </div>
      <p className="mobile-swipe-note">اسحب لتصفح المقالات <span aria-hidden="true">←</span></p>
      <div className="blog-grid" tabIndex={0} aria-label="المقالات، يمكن تمريرها أفقيًا">
        {articles.map(article => (
          <article key={article.slug} className="blog-card">
            <a className="blog-photo" href={"/blog/"+article.slug} tabIndex={-1} aria-hidden="true"><img src={articleImage(article.image)} alt={article.alt} width="1000" height="667" loading="lazy"/></a>
            <div className="blog-card-copy">
              <span className="blog-category">{article.category}</span>
              <h3><a href={"/blog/"+article.slug}>{article.title}</a></h3>
              <p>{article.description}</p>
              <a className="blog-read" href={"/blog/"+article.slug}>اقرأ المقال <span aria-hidden="true">←</span></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
