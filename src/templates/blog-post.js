import * as React from "react";
import PageHead from "../utils/PageHead";
import { graphql, Link } from "gatsby";
import Layout from "../components/Layout";
import BlogArticleBody from "../components/BlogArticleBody";
import { PageViewCounter } from "../components/ViewCounter";
import categories from "../data/categories.json";
import { formatReadableArticleHtml } from "../utils/articleHtml";
import {
  getPostSources,
  linkPostCitations,
  removePostSources,
} from "../utils/articleSources";
import { getTagPath } from "../utils/tags";

const labelByCategory = new Map(
  categories.map((category) => [category.slug, category.label]),
);

const wrapArticleTables = (html) =>
  html
    .replace(/<table(\s[^>]*)?>/g, '<div class="article-table-wrap"><table$1>')
    .replace(/<\/table>/g, "</table></div>");

const BlogPostTemplate = ({ data, pageContext }) => {
  const post = data.post;
  const categoryLabel =
    labelByCategory.get(post.fields.category) || post.frontmatter.category;
  const postSources = getPostSources(post.rawMarkdownBody);
  const articleHtml = postSources.length
    ? removePostSources(post.html)
    : post.html;
  const postHtml = linkPostCitations(
    formatReadableArticleHtml(wrapArticleTables(articleHtml)),
    postSources.length,
  );

  return (
    <Layout>
      <section className="shell section">
        <div className="article-shell">
          <article className="article">
            <p className="ui-slate article-slate">
              <b>
                <Link to={`/blog/${post.fields.category}/`}>
                  {categoryLabel}
                </Link>
              </b>
              <span>{post.frontmatter.date}</span>
              {post.timeToRead ? <span>{post.timeToRead} min read</span> : null}
            </p>
            <h1>{post.frontmatter.title}</h1>
            <p className="deck">{post.frontmatter.description}</p>
            <BlogArticleBody html={postHtml} />
            <nav
              className="related-grid adjacent-posts"
              aria-label="Adjacent posts"
            >
              {pageContext.previous && (
                <Link
                  className="related-card"
                  to={pageContext.previous.fields.slug}
                >
                  <div className="meta">previous</div>
                  <h3>{pageContext.previous.frontmatter.title}</h3>
                  <p>{pageContext.previous.frontmatter.date}</p>
                </Link>
              )}
              {pageContext.next && (
                <Link
                  className="related-card"
                  to={pageContext.next.fields.slug}
                >
                  <div className="meta">next</div>
                  <h3>{pageContext.next.frontmatter.title}</h3>
                  <p>{pageContext.next.frontmatter.date}</p>
                </Link>
              )}
            </nav>
          </article>

          <aside className="aside">
            <div className="toc">
              <div className="meta">Post</div>
              <Link to="/blog/">all posts</Link>
              <Link to={`/blog/${post.fields.category}/`}>{categoryLabel}</Link>
              <Link to="/#career">career proof</Link>
            </div>
            <div className="source-card post-info-card">
              <div className="meta">Post Info</div>
              <dl className="post-info-list">
                <div>
                  <dt>author</dt>
                  <dd>{post.frontmatter.author}</dd>
                </div>
                <div>
                  <dt>date</dt>
                  <dd>{post.frontmatter.date}</dd>
                </div>
                <div>
                  <dt>read</dt>
                  <dd>{post.timeToRead} min read</dd>
                </div>
                <div>
                  <dt>views</dt>
                  <dd>
                    <PageViewCounter />
                  </dd>
                </div>
              </dl>
              {post.frontmatter.tags?.length ? (
                <div className="post-info-tags" aria-label="Post tags">
                  {post.frontmatter.tags.map((tag) => (
                    <Link key={tag} to={getTagPath(tag)}>
                      #{tag}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
            {postSources.length ? (
              <div className="source-card post-sources-card">
                <div className="meta">Sources</div>
                <div className="post-source-list">
                  {postSources.map((source) => (
                    <a
                      key={source.number}
                      id={`post-source-${source.number}`}
                      href={source.href}
                    >
                      <span>{String(source.number).padStart(2, "0")}</span>
                      <strong>{source.label}</strong>
                      <code>{source.href}</code>
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </section>
    </Layout>
  );
};

export default BlogPostTemplate;

export const Head = ({ location, data }) => (
  <PageHead
    location={location}
    title={data.post.frontmatter.title}
    description={data.post.frontmatter.description}
    image={data.post.frontmatter.image}
    type="article"
  />
);

export const query = graphql`
  query BlogPostById($id: String!) {
    post: markdownRemark(id: { eq: $id }) {
      id
      html
      rawMarkdownBody
      timeToRead
      fields {
        slug
        category
      }
      frontmatter {
        image
        title
        date(formatString: "YYYY.MM.DD")
        description
        author
        category
        tags
      }
    }
  }
`;
