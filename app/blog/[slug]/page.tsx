import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, articleImage } from "../articles";
import { SITE_URL, SITE_NAME, isPreview } from "../../site-config";
import Header from "../../components/Header";
import { Footer } from "../../components/Footer";
import FloatingButtons from "../../components/FloatingButtons";
import ContactLink from "../../components/ContactLink";
import FAQ from "../../components/FAQ";
import Reviews from "../../components/Reviews";

type PageProps = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return articles.map(({slug}) => ({slug})); }
export async function generateMetadata({params}: PageProps): Promise<Metadata> {
  const {slug} = await params;
  const article = articles.find(item => item.slug === slug);
  if (!article) return {};
  return { title: article.title + " | هوم سبا", description: article.description, alternates: { canonical: SITE_URL + "/blog/" + slug }, robots: { index: !isPreview, follow: !isPreview }, openGraph: { title:article.title, description:article.description, url:SITE_URL+"/blog/"+slug, siteName:SITE_NAME, locale:"ar_SA", type:"article", images:[{url:articleImage(article.image),alt:article.alt}] } };
}
export default async function ArticlePage({params}: PageProps) {
  const {slug} = await params;
  const article = articles.find(item => item.slug === slug);
  if (!article) notFound();
  return <><Header/><main>
    <article className="site-section article-page">
      <nav className="article-breadcrumb" aria-label="مسار الصفحة"><a href="/">الرئيسية</a><span aria-hidden="true">/</span><a href="/blog">المدونة</a></nav>
      <span className="blog-category">{article.category}</span>
      <h1>{article.title}</h1><p className="article-lead">{article.description}</p>
      <img className="article-image" src={articleImage(article.image)} alt={article.alt} width="1000" height="667" fetchPriority="high"/>
      {article.sections.map(({title,text})=><section className="article-section" key={title}><h2>{title}</h2><p>{text}</p></section>)}
      <div className="article-book"><h2>احجز جلستك في الرياض</h2><p>تواصل معنا لمعرفة السعر والموعد المناسب لنوع الجلسة التي تفضلها.</p><ContactLink className="primary-button" message="السلام عليكم، قرأت مدونة هوم سبا وأرغب في حجز جلسة مساج رجالي في الرياض.">احجز عبر واتساب <span aria-hidden="true">←</span></ContactLink></div>
      <div className="article-related"><h2>مقالات أخرى</h2>{articles.filter(item=>item.slug!==slug).map(item=><a key={item.slug} href={"/blog/"+item.slug}>{item.title} <span aria-hidden="true">←</span></a>)}</div>
    </article><FAQ/><Reviews/></main><FloatingButtons/><Footer/></>;
}
