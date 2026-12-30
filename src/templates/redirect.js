import * as React from "react";
import PageHead from "../utils/PageHead";

const RedirectPage = ({ pageContext }) => {
  React.useEffect(() => {
    window.location.replace(pageContext.to);
  }, [pageContext.to]);

  return (
    <main>
      <p>
        Redirecting to <a href={pageContext.to}>{pageContext.to}</a>
      </p>
    </main>
  );
};

export default RedirectPage;

export const Head = ({ location, pageContext }) => (
  <>
    <meta httpEquiv="refresh" content={`0;url=${pageContext.to}`} />
    <link rel="canonical" href={pageContext.to} />
    <PageHead
      location={location}
      title="Redirecting..."
      description="새 주소로 이동합니다."
    />
  </>
);
