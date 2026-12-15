import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCountryDetail } from "../api/worldBank";
import BackLink from "../components/detail/BackLink";
import HeadLoader from "../components/detail/HeadLoader";
import ContentLoader from "../components/detail/ContentLoader";
import ErrorMessage from "./../components/common/ErrorMessage";
import Head from "../components/detail/Head";
import Highlights from "../components/detail/Highlights";
import Content from "../components/detail/Content";

const Detail = () => {
  const { code } = useParams();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  useEffect(() => {
    getCountryDetail(code)
      .then((res) => setData(res))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container py-10">
      <BackLink />

      <div className="mt-8">
        {loading ? (
          <>
            <HeadLoader />
            <ContentLoader />
          </>
        ) : error ? (
          <div className="panel">
            <ErrorMessage message={error} />
          </div>
        ) : (
          <>
            <Head details={data} />

            <div className="mt-8 animate-rise space-y-4 [animation-delay:100ms]">
              <Highlights highlights={data.highlights} />

              <Content stats={data.stats} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Detail;
